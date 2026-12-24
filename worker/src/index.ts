import { load, dump } from 'js-yaml';
import { RepoNotFoundError, suggestListing } from './suggest';

export interface Env {
	GITHUB_CLIENT_ID: string;
	GITHUB_CLIENT_SECRET: string;
	// Fine-grained PAT (or GitHub App installation token) with contents:write
	// on the target repo. Used only server-side to commit user feedback.
	GITHUB_BOT_TOKEN: string;
	AI: Ai;
	// Burst limit for /feedback, keyed by GitHub login (see wrangler.toml).
	FEEDBACK_LIMITER: RateLimit;
}

const ALLOWED_ORIGINS = new Set(['https://cli.masoko.net', 'http://localhost:4321']);

// Target repository for feedback commits. Mirrors frontend/src/lib/config.ts.
const REPO_OWNER = 'hjelev';
const REPO_NAME = 'cli';
const REPO_BRANCH = 'master';
const TOOLS_DIR = 'frontend/src/content/tools';
// Mirrors the textarea maxlength in frontend/src/pages/tools/[id].astro.
const MAX_COMMENT_LENGTH = 2000;

// Every comment is a commit to master that triggers bot workflows and a
// deploy, so cap them over a longer window too. Counted from the bot's own
// recent commits, so no extra storage is needed. The global cap must stay
// under the 100 commits one API page returns.
const FEEDBACK_WINDOW_MS = 60 * 60 * 1000;
const MAX_COMMENTS_PER_USER = 5;
const MAX_COMMENTS_TOTAL = 30;

function corsHeaders(origin: string | null): HeadersInit {
	const allowOrigin = origin && ALLOWED_ORIGINS.has(origin) ? origin : '';
	return {
		'Access-Control-Allow-Origin': allowOrigin,
		'Access-Control-Allow-Methods': 'POST, OPTIONS',
		'Access-Control-Allow-Headers': 'Content-Type',
		Vary: 'Origin',
	};
}

function json(body: unknown, status: number, origin: string | null): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
	});
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const origin = request.headers.get('Origin');
		const url = new URL(request.url);

		if (request.method === 'OPTIONS') {
			return new Response(null, { status: 204, headers: corsHeaders(origin) });
		}

		if (request.method !== 'POST') {
			const res = json({ error: 'method_not_allowed' }, 405, origin);
			res.headers.set('Allow', 'POST, OPTIONS');
			return res;
		}

		if (url.pathname === '/auth/github/token') {
			return handleTokenExchange(request, env, origin);
		}

		if (url.pathname === '/feedback') {
			return handleFeedback(request, env, origin);
		}

		if (url.pathname === '/suggest') {
			return handleSuggest(request, env, origin);
		}

		return json({ error: 'not_found' }, 404, origin);
	},
};

async function handleTokenExchange(request: Request, env: Env, origin: string | null): Promise<Response> {
	let code: unknown;
	try {
		const body = (await request.json()) as { code?: unknown };
		code = body.code;
	} catch {
		return json({ error: 'invalid_json_body' }, 400, origin);
	}

	if (typeof code !== 'string' || code.length === 0) {
		return json({ error: 'missing_code' }, 400, origin);
	}

	const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		body: JSON.stringify({
			client_id: env.GITHUB_CLIENT_ID,
			client_secret: env.GITHUB_CLIENT_SECRET,
			code,
		}),
	});

	const tokenData = await tokenResponse.json<{
		access_token?: string;
		error?: string;
		error_description?: string;
	}>();

	if (!tokenResponse.ok || tokenData.error || !tokenData.access_token) {
		return json(
			{ error: tokenData.error ?? 'token_exchange_failed', error_description: tokenData.error_description },
			502,
			origin,
		);
	}

	return json({ access_token: tokenData.access_token }, 200, origin);
}

// Mirror the zod schemas in frontend/src/lib/schema.ts (separate deploy
// bundle) — keep in sync.
interface Comment {
	user: string;
	body: string;
	date: string;
}

async function handleFeedback(request: Request, env: Env, origin: string | null): Promise<Response> {
	if (!env.GITHUB_BOT_TOKEN) {
		return json({ error: 'feedback_not_configured' }, 503, origin);
	}

	let body: { token?: unknown; toolId?: unknown; comment?: unknown };
	try {
		body = (await request.json()) as typeof body;
	} catch {
		return json({ error: 'invalid_json_body' }, 400, origin);
	}

	const { token } = body;
	if (typeof token !== 'string' || token.length === 0) {
		return json({ error: 'missing_token' }, 400, origin);
	}

	// toolId maps directly to a file path, so constrain it to a safe slug.
	const toolId = typeof body.toolId === 'string' ? body.toolId.trim() : '';
	if (!/^[a-z0-9][a-z0-9-]*$/.test(toolId)) {
		return json({ error: 'invalid_tool_id' }, 400, origin);
	}

	let comment: string | undefined;
	if (body.comment !== undefined && body.comment !== null) {
		if (typeof body.comment !== 'string') {
			return json({ error: 'invalid_comment' }, 400, origin);
		}
		const trimmed = body.comment.trim();
		if (trimmed.length > MAX_COMMENT_LENGTH) {
			return json({ error: 'comment_too_long' }, 400, origin);
		}
		if (trimmed.length > 0) comment = trimmed;
	}

	if (comment === undefined) {
		return json({ error: 'empty_feedback' }, 400, origin);
	}

	// Verify the visitor's identity from their own token — never trust a
	// client-supplied login. This is what "requires GitHub auth" enforces.
	const user = await fetchGitHubUser(token);
	if (!user) {
		return json({ error: 'invalid_credentials' }, 401, origin);
	}

	const { success } = await env.FEEDBACK_LIMITER.limit({ key: user.login.toLowerCase() });
	if (!success) {
		return json({ error: 'rate_limited' }, 429, origin);
	}

	let recent: { total: number; byUser: number };
	try {
		recent = await countRecentComments(env.GITHUB_BOT_TOKEN, user.login);
	} catch {
		return json({ error: 'commit_failed' }, 502, origin);
	}
	if (recent.byUser >= MAX_COMMENTS_PER_USER || recent.total >= MAX_COMMENTS_TOTAL) {
		return json({ error: 'rate_limited' }, 429, origin);
	}

	const date = new Date().toISOString();

	try {
		await commitFeedback(env.GITHUB_BOT_TOKEN, toolId, user.login, { comment, date });
	} catch (err) {
		if (err instanceof ToolNotFoundError) {
			return json({ error: 'tool_not_found' }, 404, origin);
		}
		return json({ error: 'commit_failed' }, 502, origin);
	}

	return json({ ok: true, user, comment, date }, 200, origin);
}

// Drafts a description and category for a repository. Restricted to the repo
// owner so nobody else can spend the daily Workers AI allocation.
async function handleSuggest(request: Request, env: Env, origin: string | null): Promise<Response> {
	let body: { token?: unknown; host?: unknown; owner?: unknown; repo?: unknown; categories?: unknown };
	try {
		body = (await request.json()) as typeof body;
	} catch {
		return json({ error: 'invalid_json_body' }, 400, origin);
	}

	const { token, host, owner, repo, categories } = body;
	if (typeof token !== 'string' || token.length === 0) {
		return json({ error: 'missing_token' }, 400, origin);
	}
	if (
		(host !== 'github' && host !== 'codeberg') ||
		!isRepoSegment(owner) ||
		!isRepoSegment(repo) ||
		!Array.isArray(categories) ||
		categories.length === 0 ||
		!categories.every((c) => typeof c === 'string')
	) {
		return json({ error: 'invalid_request' }, 400, origin);
	}

	const user = await fetchGitHubUser(token);
	if (!user) {
		return json({ error: 'invalid_credentials' }, 401, origin);
	}
	if (user.login.toLowerCase() !== REPO_OWNER) {
		return json({ error: 'forbidden' }, 403, origin);
	}

	try {
		return json(await suggestListing(env.AI, token, { host, owner, repo, categories }), 200, origin);
	} catch (err) {
		if (err instanceof RepoNotFoundError) {
			return json({ error: 'repo_not_found' }, 404, origin);
		}
		console.error('suggest failed', err);
		return json({ error: 'suggest_failed' }, 502, origin);
	}
}

// Rejects "." and ".." so the value can't traverse the API path.
function isRepoSegment(value: unknown): value is string {
	return typeof value === 'string' && /^[\w.-]+$/.test(value) && !/^\.+$/.test(value);
}

// Near-twin of fetchGitHubUser in frontend/src/lib/github-auth.ts (separate
// deploy bundle) — keep in sync. This one returns null instead of throwing.
async function fetchGitHubUser(token: string): Promise<{ login: string; avatar_url: string } | null> {
	const res = await fetch('https://api.github.com/user', {
		headers: {
			Authorization: `Bearer ${token}`,
			Accept: 'application/vnd.github+json',
			'User-Agent': 'cli-directory-worker',
		},
	});
	if (!res.ok) return null;
	const data = (await res.json()) as { login?: string; avatar_url?: string };
	if (!data.login) return null;
	return { login: data.login, avatar_url: data.avatar_url ?? '' };
}

class ToolNotFoundError extends Error {}

interface FeedbackPayload {
	comment: string;
	date: string;
}

// Reads the tool's .md, appends the feedback to its frontmatter, and commits
// it back with the bot token. Retries on the optimistic-lock (409) that
// GitHub returns when the file SHA changed between read and write.
async function commitFeedback(
	botToken: string,
	toolId: string,
	login: string,
	payload: FeedbackPayload,
): Promise<void> {
	const path = `${TOOLS_DIR}/${toolId}.md`;

	for (let attempt = 0; attempt < 3; attempt++) {
		const file = await getFile(botToken, path);
		if (!file) throw new ToolNotFoundError(toolId);

		const updated = applyFeedback(file.text, login, payload);
		const message = buildCommitMessage(login);

		const res = await ghApi(botToken, `/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`, {
			method: 'PUT',
			body: JSON.stringify({
				message,
				content: toBase64Utf8(updated),
				sha: file.sha,
				branch: REPO_BRANCH,
			}),
		});

		if (res.ok) return;
		// 409 = SHA conflict; re-read and retry. Anything else is fatal.
		if (res.status !== 409) throw new Error(`commit failed: ${res.status}`);
	}

	throw new Error('commit failed after retries');
}

function buildCommitMessage(login: string): string {
	return `Add comment from @${login}`;
}

// Matches buildCommitMessage; the login is the first line's last word.
const COMMENT_COMMIT_RE = /^Add comment from @(\S+)$/;

// Counts comment commits on master within FEEDBACK_WINDOW_MS, overall and for
// one login.
async function countRecentComments(botToken: string, login: string): Promise<{ total: number; byUser: number }> {
	const since = new Date(Date.now() - FEEDBACK_WINDOW_MS).toISOString();
	const params = new URLSearchParams({ sha: REPO_BRANCH, path: TOOLS_DIR, since, per_page: '100' });
	const res = await ghApi(botToken, `/repos/${REPO_OWNER}/${REPO_NAME}/commits?${params}`);
	if (!res.ok) throw new Error(`commit list failed: ${res.status}`);

	const commits = (await res.json()) as Array<{ commit: { message: string } }>;
	let total = 0;
	let byUser = 0;
	for (const { commit } of commits) {
		const match = commit.message.split('\n', 1)[0].match(COMMENT_COMMIT_RE);
		if (!match) continue;
		total++;
		if (match[1].toLowerCase() === login.toLowerCase()) byUser++;
	}
	return { total, byUser };
}

async function getFile(botToken: string, path: string): Promise<{ text: string; sha: string } | null> {
	const res = await ghApi(
		botToken,
		`/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}?ref=${REPO_BRANCH}`,
	);
	if (res.status === 404) return null;
	if (!res.ok) throw new Error(`read failed: ${res.status}`);
	const data = (await res.json()) as { content: string; sha: string };
	return { text: fromBase64Utf8(data.content), sha: data.sha };
}

// Bot-token twin of ghFetch in frontend/src/lib/github-submit.ts (separate
// deploy bundle) — keep in sync.
function ghApi(botToken: string, path: string, init: RequestInit = {}): Promise<Response> {
	return fetch(`https://api.github.com${path}`, {
		...init,
		headers: {
			Authorization: `Bearer ${botToken}`,
			Accept: 'application/vnd.github+json',
			'X-GitHub-Api-Version': '2022-11-28',
			'User-Agent': 'cli-directory-worker',
			...(init.headers ?? {}),
		},
	});
}

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

// Parses the `---` frontmatter block, appends the feedback to the comments
// array, and re-serializes.
function applyFeedback(fileText: string, login: string, payload: FeedbackPayload): string {
	const match = fileText.match(FRONTMATTER_RE);
	if (!match) throw new Error('malformed frontmatter');

	const data = (load(match[1]) ?? {}) as Record<string, unknown>;
	const body = match[2];

	const comments = Array.isArray(data.comments) ? (data.comments as Comment[]) : [];
	comments.push({ user: login, body: payload.comment, date: payload.date });
	data.comments = comments;

	// lineWidth: -1 keeps long descriptions/URLs on one line, minimizing churn.
	const frontmatter = dump(data, { lineWidth: -1 });
	return `---\n${frontmatter}---\n${body}`;
}

// Duplicated in frontend/src/lib/github-submit.ts (separate deploy bundle) —
// keep in sync.
function toBase64Utf8(str: string): string {
	const bytes = new TextEncoder().encode(str);
	let binary = '';
	bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
	return btoa(binary);
}

function fromBase64Utf8(base64: string): string {
	const binary = atob(base64.replace(/\n/g, ''));
	const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
	return new TextDecoder().decode(bytes);
}
