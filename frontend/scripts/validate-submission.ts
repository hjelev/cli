import { execFileSync, execSync } from 'node:child_process';
import path from 'node:path';
import { parseCategoryFile, parseToolFile } from './lib/load-tool.ts';
import { SITE_ORIGIN, TARGET_OWNER } from '../src/lib/config.ts';
import { checkRepoStars } from '../src/lib/repo-stars.ts';
import { findSvgProblems } from './lib/svg-safety.ts';

const repoRoot = path.resolve(import.meta.dirname, '..');
// `git diff --name-only` prints paths relative to the git top-level, even when
// run from frontend/ — so resolve changed files against the repo root, not here.
const gitRoot = path.resolve(import.meta.dirname, '../..');
const baseSha = process.env.BASE_SHA;
const headSha = process.env.HEAD_SHA;

if (!baseSha || !headSha) {
	console.error('BASE_SHA and HEAD_SHA environment variables are required.');
	process.exit(1);
}

const diffOutput = execSync(
	`git diff --name-only --diff-filter=d ${baseSha} ${headSha} -- 'src/content/tools/*.md' 'src/content/categories/*.md'`,
	{ cwd: repoRoot, encoding: 'utf8' },
);
const changedFiles = diffOutput
	.split('\n')
	.map((line) => line.trim())
	.filter(Boolean);

let hasErrors = false;

// SVG uploads are checked on their own, since a PR can add one without
// touching a listing.
const changedSvgs = execFileSync(
	'git',
	['diff', '--name-only', '--diff-filter=d', baseSha, headSha, '--', 'public/uploads/**/*.svg'],
	{ cwd: repoRoot, encoding: 'utf8' },
)
	.split('\n')
	.map((line) => line.trim())
	.filter(Boolean);

for (const svgPath of changedSvgs) {
	const svg = execFileSync('git', ['show', `${headSha}:${svgPath}`], { cwd: gitRoot, encoding: 'utf8' });
	const problems = findSvgProblems(svg);
	if (problems.length > 0) {
		hasErrors = true;
		console.error(`❌ ${svgPath}: SVG contains active content (${problems.join(', ')}). Remove it or upload a PNG instead.`);
	} else {
		console.log(`✅ ${svgPath}: SVG is static`);
	}
}

if (changedFiles.length === 0) {
	if (hasErrors) {
		console.error('\nValidation failed.');
		process.exit(1);
	}
	console.log('No tool or category submission files changed — nothing else to validate.');
	process.exit(0);
}

// New listings from anyone but the repo owner must include a logo and a
// screenshot/demo, and their repo needs enough stars. Edits are exempt so
// older listings that don't meet these rules stay editable.
const prAuthor = process.env.PR_AUTHOR;
const strictSubmission = prAuthor !== undefined && prAuthor.toLowerCase() !== TARGET_OWNER.toLowerCase();

const CATEGORY_PATH_RE = /\/content\/categories\//;

async function checkUrl(url: string): Promise<boolean> {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 10_000);
	try {
		let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: controller.signal });
		if (res.status === 405 || res.status === 501) {
			res = await fetch(url, { method: 'GET', redirect: 'follow', signal: controller.signal });
		}
		return res.ok;
	} catch {
		return false;
	} finally {
		clearTimeout(timeout);
	}
}

// Uploaded logo/media are committed to the submitter's PR branch, not
// `master` — so the production URL (`SITE_ORIGIN`/uploads/...) 404s until the
// PR is merged and the site redeploys. Rather than fetching that not-yet-live
// URL, check the file exists in the PR's own head commit.
const UPLOAD_URL_PREFIX = `${SITE_ORIGIN}/uploads/`;

function localUploadPath(url: string): string | null {
	if (!url.startsWith(UPLOAD_URL_PREFIX)) return null;
	return `frontend/public/uploads/${url.slice(UPLOAD_URL_PREFIX.length)}`;
}

function existsAt(sha: string, relativePath: string): boolean {
	try {
		execFileSync('git', ['cat-file', '-e', `${sha}:${relativePath}`], { cwd: gitRoot, stdio: 'ignore' });
		return true;
	} catch {
		return false;
	}
}


for (const relativePath of changedFiles) {
	const fullPath = path.resolve(gitRoot, relativePath);

	if (CATEGORY_PATH_RE.test(relativePath)) {
		const parsed = parseCategoryFile(fullPath);
		if ('issues' in parsed) {
			hasErrors = true;
			console.error(`\n❌ ${relativePath} — schema validation failed:`);
			for (const issue of parsed.issues) {
				console.error(`   - ${issue}`);
			}
		} else {
			console.log(`✅ ${relativePath}: schema valid`);
		}
		continue;
	}

	const parsed = parseToolFile(fullPath);

	if ('issues' in parsed) {
		hasErrors = true;
		console.error(`\n❌ ${relativePath} — schema validation failed:`);
		for (const issue of parsed.issues) {
			console.error(`   - ${issue}`);
		}
		continue;
	}
	console.log(`✅ ${relativePath}: schema valid`);

	const { tool } = parsed;

	if (strictSubmission && !existsAt(baseSha!, relativePath)) {
		for (const field of ['logo', 'media'] as const) {
			if (tool[field]) continue;
			hasErrors = true;
			console.error(`❌ ${relativePath}: ${field} is required for new submissions`);
		}
		const starsError = await checkRepoStars(tool.repository_url, process.env.GITHUB_TOKEN);
		if (starsError) {
			hasErrors = true;
			console.error(`❌ ${relativePath}: ${starsError}`);
		}
	}

	const urlFields: Array<[string, string | undefined]> = [
		['repository_url', tool.repository_url],
		['website', tool.website],
		['media', tool.media],
		['logo', tool.logo],
	];

	const urlChecks = await Promise.all(
		urlFields
			.filter((entry): entry is [string, string] => Boolean(entry[1]))
			.map(async ([field, url]) => {
				const localPath = localUploadPath(url);
				const reachable = localPath ? existsAt(headSha!, localPath) : await checkUrl(url);
				return { field, url, localPath, reachable };
			}),
	);

	for (const { field, url, localPath, reachable } of urlChecks) {
		if (!reachable) {
			hasErrors = true;
			const detail = localPath
				? `not found in this PR (expected ${localPath})`
				: 'is not reachable (did not return a successful response)';
			console.error(`❌ ${relativePath}: ${field} (${url}) ${detail}`);
		} else {
			console.log(`✅ ${relativePath}: ${field} reachable`);
		}
	}
}

if (hasErrors) {
	console.error('\nValidation failed.');
	process.exit(1);
}

console.log('\nAll submissions valid.');
