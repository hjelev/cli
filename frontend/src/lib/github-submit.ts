import { dump, load } from 'js-yaml';
import { TARGET_BRANCH, TARGET_OWNER, TARGET_REPO } from './config';
import { checkRepoStars } from './repo-stars';
import { slugify } from './slug';
import { buildUploadUrl, extensionForFile, fileToBase64, type UploadableField } from './upload';
import type { CategoryFormData, LanguageFormData, PreservedToolFields, ToolFormData } from './schema';

export type { ToolFormData };

const GITHUB_API = 'https://api.github.com';

function authHeaders(token: string): HeadersInit {
	return {
		Authorization: `Bearer ${token}`,
		Accept: 'application/vnd.github+json',
		'X-GitHub-Api-Version': '2022-11-28',
	};
}

// Runs with the visitor's own OAuth token. The Worker has its own bot-token
// twin (`ghApi` in worker/src/index.ts) — keep the two in sync.
async function ghFetch(token: string, path: string, init: RequestInit = {}): Promise<Response> {
	return fetch(`${GITHUB_API}${path}`, {
		...init,
		headers: { ...authHeaders(token), ...(init.headers ?? {}) },
	});
}

async function readErrorMessage(res: Response, fallback: string): Promise<string> {
	const body = (await res.json().catch(() => ({}))) as { message?: string };
	return body.message ?? fallback;
}

export async function getAuthenticatedLogin(token: string): Promise<string> {
	const res = await ghFetch(token, '/user');
	if (!res.ok) throw new Error(await readErrorMessage(res, 'Could not verify your GitHub account.'));
	const data = (await res.json()) as { login: string };
	return data.login;
}

async function ensureFork(token: string, login: string): Promise<void> {
	const existing = await ghFetch(token, `/repos/${login}/${TARGET_REPO}`);
	if (existing.ok) return;

	const forkRes = await ghFetch(token, `/repos/${TARGET_OWNER}/${TARGET_REPO}/forks`, { method: 'POST' });
	if (!forkRes.ok) throw new Error(await readErrorMessage(forkRes, 'Could not fork the repository.'));

	for (let attempt = 0; attempt < 10; attempt++) {
		await new Promise((resolve) => setTimeout(resolve, 1500));
		const check = await ghFetch(token, `/repos/${login}/${TARGET_REPO}`);
		if (check.ok) return;
	}
	throw new Error('Timed out waiting for your fork to become ready. Please try submitting again.');
}

// Reads the SHA from the *fork's* branch, not upstream's: a returning
// submitter's fork may be behind, and creating a ref that points at a SHA the
// fork doesn't have fails. A slightly older base is fine — the PR only adds a
// new file.
async function getForkBranchSha(token: string, login: string): Promise<string> {
	const res = await ghFetch(token, `/repos/${login}/${TARGET_REPO}/git/ref/heads/${TARGET_BRANCH}`);
	if (!res.ok) throw new Error(await readErrorMessage(res, 'Could not read your fork’s default branch.'));
	const data = (await res.json()) as { object: { sha: string } };
	return data.object.sha;
}

async function createBranch(token: string, login: string, branch: string, sha: string): Promise<void> {
	const res = await ghFetch(token, `/repos/${login}/${TARGET_REPO}/git/refs`, {
		method: 'POST',
		body: JSON.stringify({ ref: `refs/heads/${branch}`, sha }),
	});
	if (!res.ok) throw new Error(await readErrorMessage(res, 'Could not create a branch on your fork.'));
}

// Best-effort fast-forward of the fork's target branch to match upstream.
// Only used before editing: a stale fork copy of the file being edited could
// resurrect comments/repo_* that changed upstream since the fork
// was created. Failures are swallowed — worst case we fall back to the
// fork's own (possibly slightly stale) branch tip, same as submitTool always
// has, which is an acceptable degraded path, not silent corruption.
async function syncForkWithUpstream(token: string, login: string): Promise<void> {
	await ghFetch(token, `/repos/${login}/${TARGET_REPO}/merge-upstream`, {
		method: 'POST',
		body: JSON.stringify({ branch: TARGET_BRANCH }),
	}).catch(() => undefined);
}

// Duplicated in worker/src/index.ts (separate deploy bundle) — keep in sync.
function toBase64Utf8(str: string): string {
	const bytes = new TextEncoder().encode(str);
	let binary = '';
	bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
	return btoa(binary);
}

// Duplicated in worker/src/index.ts (separate deploy bundle) — keep in sync.
function fromBase64Utf8(base64: string): string {
	const binary = atob(base64.replace(/\n/g, ''));
	const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
	return new TextDecoder().decode(bytes);
}

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

function buildFrontmatter(data: ToolFormData, preserved?: PreservedToolFields): Record<string, unknown> {
	const frontmatter: Record<string, unknown> = {
		name: data.name,
		category: data.category,
		short_description: data.short_description,
		description: data.description,
		repository_url: data.repository_url,
		website: data.website,
		author: data.author,
		license: data.license,
		language: data.language,
		installation: data.installation,
		platforms: data.platforms,
		tags: data.tags,
		media: data.media,
		logo: data.logo,
		updated: new Date().toISOString().slice(0, 10),
		...preserved,
	};
	// js-yaml would serialize absent optional fields as `key: undefined`.
	for (const key of Object.keys(frontmatter)) {
		if (frontmatter[key] === undefined) delete frontmatter[key];
	}
	return frontmatter;
}

function buildToolFileContent(data: ToolFormData): string {
	return `---\n${dump(buildFrontmatter(data))}---\n`;
}

// Merges edited form data into the current file's frontmatter, carrying
// forward comments/repo_* (never collected by the form) and the
// trailing markdown body verbatim.
function buildEditedToolFileContent(data: ToolFormData, currentFileText: string): string {
	const match = currentFileText.match(FRONTMATTER_RE);
	if (!match) throw new Error('The existing tool file has malformed frontmatter.');

	const current = (load(match[1]) ?? {}) as Record<string, unknown>;
	const body = match[2];

	const preserved: PreservedToolFields = {
		comments: Array.isArray(current.comments) ? (current.comments as PreservedToolFields['comments']) : [],
		repo_stars: current.repo_stars as PreservedToolFields['repo_stars'],
		repo_stars_recent: current.repo_stars_recent as PreservedToolFields['repo_stars_recent'],
		repo_updated: current.repo_updated as PreservedToolFields['repo_updated'],
		repo_created: current.repo_created as PreservedToolFields['repo_created'],
		repo_release: current.repo_release as PreservedToolFields['repo_release'],
		repo_release_date: current.repo_release_date as PreservedToolFields['repo_release_date'],
		repo_badge: current.repo_badge as PreservedToolFields['repo_badge'],
	};

	const frontmatter = buildFrontmatter(data, preserved);
	return `---\n${dump(frontmatter)}---\n${body}`;
}

// Shared by category and language files — both schemas are just `{ description }`,
// so one pair of builders covers them instead of duplicating per entity.
function buildDescriptionFileContent(data: CategoryFormData | LanguageFormData): string {
	return `---\n${dump(data)}---\n`;
}

// Category/language files have no fields beyond `description` to preserve, so
// unlike buildEditedToolFileContent this only needs the trailing body carried
// forward — there's nothing server/worker-written to merge back in.
function buildEditedDescriptionFileContent(data: CategoryFormData | LanguageFormData, currentFileText: string): string {
	const match = currentFileText.match(FRONTMATTER_RE);
	const body = match ? match[2] : '';
	return `---\n${dump(data)}---\n${body}`;
}

async function getFileOnBranch(
	token: string,
	login: string,
	path: string,
	branch: string,
): Promise<{ text: string; sha: string } | null> {
	const res = await ghFetch(token, `/repos/${login}/${TARGET_REPO}/contents/${path}?ref=${branch}`);
	if (res.status === 404) return null;
	if (!res.ok) throw new Error(await readErrorMessage(res, 'Could not read the existing tool file from your fork.'));
	const data = (await res.json()) as { content: string; sha: string };
	return { text: fromBase64Utf8(data.content), sha: data.sha };
}

// Shared PUT for both text (markdown) and binary (upload) commits — callers
// encode `contentBase64` themselves since the encoding strategy differs
// (toBase64Utf8 for text, fileToBase64 for uploaded binaries).
async function commitFile(
	token: string,
	login: string,
	branch: string,
	path: string,
	contentBase64: string,
	message: string,
	sha?: string,
): Promise<void> {
	const res = await ghFetch(token, `/repos/${login}/${TARGET_REPO}/contents/${path}`, {
		method: 'PUT',
		body: JSON.stringify({ message, content: contentBase64, branch, ...(sha ? { sha } : {}) }),
	});
	if (!res.ok) throw new Error(await readErrorMessage(res, 'Could not commit the file to your fork.'));
}

// Like getFileOnBranch but skips decoding content — binary uploads (images,
// video) aren't valid UTF-8 text and fromBase64Utf8 shouldn't run against
// them. Returns undefined for a path that doesn't exist yet on this branch,
// so the caller's PUT omits `sha` (fresh file) instead of erroring.
async function getExistingFileSha(token: string, login: string, path: string, branch: string): Promise<string | undefined> {
	const res = await ghFetch(token, `/repos/${login}/${TARGET_REPO}/contents/${path}?ref=${branch}`);
	if (res.status === 404) return undefined;
	if (!res.ok) throw new Error(await readErrorMessage(res, 'Could not check for an existing upload on your fork.'));
	const data = (await res.json()) as { sha: string };
	return data.sha;
}

// Commits an uploaded logo/media file to `frontend/public/uploads/{slug}/{field}.{ext}`
// and returns the final production URL to store in frontmatter. If a prior
// upload used a different extension (e.g. was .png, now .gif), the old file
// is left orphaned rather than deleted — harmless once frontmatter stops
// pointing at it, and not worth a second sha-lookup/DELETE call to clean up.
async function commitUpload(
	token: string,
	login: string,
	branch: string,
	slug: string,
	field: UploadableField,
	file: File,
): Promise<string> {
	const ext = extensionForFile(file);
	if (!ext) throw new Error(`${file.name} isn't a supported file type.`);
	const path = `frontend/public/uploads/${slug}/${field}.${ext}`;
	const sha = await getExistingFileSha(token, login, path, branch);
	const contentBase64 = await fileToBase64(file);
	await commitFile(token, login, branch, path, contentBase64, `Add ${field} for ${slug}`, sha);
	return buildUploadUrl(slug, field, ext);
}

async function openPullRequest(
	token: string,
	login: string,
	branch: string,
	title: string,
	body: string,
): Promise<{ prUrl: string; merged: boolean }> {
	const res = await ghFetch(token, `/repos/${TARGET_OWNER}/${TARGET_REPO}/pulls`, {
		method: 'POST',
		body: JSON.stringify({ title, head: `${login}:${branch}`, base: TARGET_BRANCH, body }),
	});
	if (!res.ok) throw new Error(await readErrorMessage(res, 'Could not open the pull request.'));
	const data = (await res.json()) as { html_url: string; number: number };
	const merged = login === TARGET_OWNER ? await autoMergeOwnPullRequest(token, data.number, branch) : false;
	return { prUrl: data.html_url, merged };
}

// The repo owner's own submissions/edits skip review: merge straight away
// with the owner's token. Merging as the user (not a bot/GITHUB_TOKEN) matters
// — the resulting push to master is what triggers deploy.yml and the other
// push workflows. Best-effort: GitHub often hasn't computed mergeability
// for a seconds-old PR (405/409), so retry briefly; if it still won't merge,
// the PR is simply left open for a manual merge rather than failing the
// submission that already succeeded.
async function autoMergeOwnPullRequest(token: string, prNumber: number, branch: string): Promise<boolean> {
	for (let attempt = 0; attempt < 5; attempt++) {
		if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
		const res = await ghFetch(token, `/repos/${TARGET_OWNER}/${TARGET_REPO}/pulls/${prNumber}/merge`, {
			method: 'PUT',
			body: JSON.stringify({ merge_method: 'merge' }),
		}).catch(() => undefined);
		if (res?.ok) {
			// The owner's "fork" is the upstream repo itself, so the head branch
			// lives there — clean it up (the repo doesn't auto-delete merged heads).
			await ghFetch(token, `/repos/${TARGET_OWNER}/${TARGET_REPO}/git/refs/heads/${branch}`, {
				method: 'DELETE',
			}).catch(() => undefined);
			return true;
		}
		if (res && res.status !== 405 && res.status !== 409) return false;
	}
	return false;
}

// Uploads are owner-only; the form hides the option for everyone else, but
// guard here too so a crafted call can't commit binaries from a fork.
function assertUploadsAllowed(login: string, files?: Partial<Record<UploadableField, File>>): void {
	if (files && Object.values(files).some(Boolean) && login.toLowerCase() !== TARGET_OWNER.toLowerCase()) {
		throw new Error('Image uploads are restricted — please provide an image URL instead.');
	}
}

// Extra rules for new listings from anyone but the repo owner. Mirrors the PR
// check in validate-submission.ts.
async function assertSubmissionAllowed(token: string, login: string, data: ToolFormData): Promise<void> {
	if (login.toLowerCase() === TARGET_OWNER.toLowerCase()) return;
	if (!(data.logo && data.media)) {
		throw new Error('Please provide both a logo and a screenshot or demo.');
	}
	const starsError = await checkRepoStars(data.repository_url, token);
	if (starsError) throw new Error(starsError);
}

export async function submitTool(
	token: string,
	data: ToolFormData,
	files?: Partial<Record<UploadableField, File>>,
): Promise<{ prUrl: string; merged: boolean }> {
	const login = await getAuthenticatedLogin(token);
	assertUploadsAllowed(login, files);
	await assertSubmissionAllowed(token, login, data);
	await ensureFork(token, login);
	const sha = await getForkBranchSha(token, login);

	const slug = slugify(data.name);
	// Checked before branching so a duplicate leaves no stray branch/uploads —
	// otherwise the final PUT fails with GitHub's cryptic `"sha" wasn't supplied`.
	const toolPath = `frontend/src/content/tools/${slug}.md`;
	if (await getExistingFileSha(token, login, toolPath, TARGET_BRANCH)) {
		throw new Error(
			`A listing with the id "${slug}" already exists. Edit it at /tools/${slug}/ instead, or pick a different name.`,
		);
	}

	const branch = `submission-${slug}-${Date.now()}`;
	await createBranch(token, login, branch, sha);

	const resolved: ToolFormData = { ...data };
	if (files?.logo) resolved.logo = await commitUpload(token, login, branch, slug, 'logo', files.logo);
	if (files?.media) resolved.media = await commitUpload(token, login, branch, slug, 'media', files.media);

	const content = buildToolFileContent(resolved);
	await commitFile(
		token,
		login,
		branch,
		toolPath,
		toBase64Utf8(content),
		`Add ${data.name} to the directory`,
	);

	return openPullRequest(
		token,
		login,
		branch,
		`Add ${data.name}`,
		`Submitted by @${login} via the directory's submission form.`,
	);
}

// The tool's id/filename never changes here, even if `data.name` did — the
// path is the file's identity (see content.config.ts's glob loader), not
// derived from frontmatter. Re-slugifying the (possibly edited) name would
// silently orphan the original file and create a duplicate instead.
export async function editTool(
	token: string,
	toolId: string,
	data: ToolFormData,
	files?: Partial<Record<UploadableField, File>>,
): Promise<{ prUrl: string; merged: boolean }> {
	const login = await getAuthenticatedLogin(token);
	assertUploadsAllowed(login, files);
	await ensureFork(token, login);
	await syncForkWithUpstream(token, login);
	const sha = await getForkBranchSha(token, login);

	const branch = `edit-${toolId}-${Date.now()}`;
	await createBranch(token, login, branch, sha);

	const path = `frontend/src/content/tools/${toolId}.md`;
	const current = await getFileOnBranch(token, login, path, branch);
	if (!current) throw new Error(`Could not find ${toolId} in the repository. It may have been renamed or removed.`);

	const resolved: ToolFormData = { ...data };
	if (files?.logo) resolved.logo = await commitUpload(token, login, branch, toolId, 'logo', files.logo);
	if (files?.media) resolved.media = await commitUpload(token, login, branch, toolId, 'media', files.media);

	const content = buildEditedToolFileContent(resolved, current.text);
	await commitFile(token, login, branch, path, toBase64Utf8(content), `Update ${data.name}`, current.sha);

	return openPullRequest(
		token,
		login,
		branch,
		`Update ${data.name}`,
		`Edited by @${login} via the directory's edit form.`,
	);
}

// Unlike editTool, tolerates a missing file: not every category is
// guaranteed to have a seed file, so a first edit creates one instead of
// hard-failing.
export async function editCategory(
	token: string,
	categorySlug: string,
	categoryLabel: string,
	data: CategoryFormData,
): Promise<{ prUrl: string; merged: boolean }> {
	const login = await getAuthenticatedLogin(token);
	await ensureFork(token, login);
	await syncForkWithUpstream(token, login);
	const sha = await getForkBranchSha(token, login);

	const branch = `edit-category-${categorySlug}-${Date.now()}`;
	await createBranch(token, login, branch, sha);

	const path = `frontend/src/content/categories/${categorySlug}.md`;
	const current = await getFileOnBranch(token, login, path, branch);
	const content = current ? buildEditedDescriptionFileContent(data, current.text) : buildDescriptionFileContent(data);

	await commitFile(
		token,
		login,
		branch,
		path,
		toBase64Utf8(content),
		`Update ${categoryLabel} category description`,
		current?.sha,
	);

	return openPullRequest(
		token,
		login,
		branch,
		`Update ${categoryLabel} category description`,
		`Edited by @${login} via the directory's category edit form.`,
	);
}

// Unlike editTool, tolerates a missing file: not every language is
// guaranteed to have a seed file, so a first edit creates one instead of
// hard-failing.
export async function editLanguage(
	token: string,
	languageSlug: string,
	languageLabel: string,
	data: LanguageFormData,
): Promise<{ prUrl: string; merged: boolean }> {
	const login = await getAuthenticatedLogin(token);
	await ensureFork(token, login);
	await syncForkWithUpstream(token, login);
	const sha = await getForkBranchSha(token, login);

	const branch = `edit-language-${languageSlug}-${Date.now()}`;
	await createBranch(token, login, branch, sha);

	const path = `frontend/src/content/languages/${languageSlug}.md`;
	const current = await getFileOnBranch(token, login, path, branch);
	const content = current ? buildEditedDescriptionFileContent(data, current.text) : buildDescriptionFileContent(data);

	await commitFile(
		token,
		login,
		branch,
		path,
		toBase64Utf8(content),
		`Update ${languageLabel} language description`,
		current?.sha,
	);

	return openPullRequest(
		token,
		login,
		branch,
		`Update ${languageLabel} language description`,
		`Edited by @${login} via the directory's language edit form.`,
	);
}
