import { parseRepoUrl } from './github-repo';

// Minimum repo stars for a new listing from anyone but the site owner.
// Enforced by submitTool in the browser and by scripts/validate-submission.ts
// on the PR.
export const MIN_REPO_STARS = 10;

function starsRequest(url: string, githubToken?: string): { api: string; field: string; headers?: HeadersInit } | null {
	const parsed = parseRepoUrl(url);
	if (parsed?.host === 'github') {
		return {
			api: `https://api.github.com/repos/${parsed.owner}/${parsed.repo}`,
			field: 'stargazers_count',
			headers: {
				Accept: 'application/vnd.github+json',
				...(githubToken ? { Authorization: `Bearer ${githubToken}` } : {}),
			},
		};
	}
	if (parsed?.host === 'codeberg') {
		return { api: `https://codeberg.org/api/v1/repos/${parsed.owner}/${parsed.repo}`, field: 'stars_count' };
	}
	// GitLab projects can sit under nested groups, so the whole path is the id.
	const gitlab = url.trim().match(/^https?:\/\/gitlab\.com\/([^?#]+)/i);
	if (gitlab) {
		const project = gitlab[1].split('/-/')[0].replace(/\/+$/, '').replace(/\.git$/, '');
		return { api: `https://gitlab.com/api/v4/projects/${encodeURIComponent(project)}`, field: 'star_count' };
	}
	return null;
}

// Returns why the repo doesn't qualify, or null if it has enough stars. A
// count that can't be read is a rejection too, or the rule would be easy to skip.
export async function checkRepoStars(url: string, githubToken?: string): Promise<string | null> {
	const request = starsRequest(url, githubToken);
	if (!request) return 'The repository must be on GitHub, GitLab or Codeberg so its stars can be checked.';

	const res = await fetch(request.api, { headers: request.headers }).catch(() => undefined);
	if (res?.status === 404) return 'The repository was not found. Check the repository URL.';
	const data = res?.ok ? ((await res.json().catch(() => ({}))) as Record<string, unknown>) : {};
	const stars = data[request.field];
	if (typeof stars !== 'number') return "Could not read the repository's star count. Please try again later.";
	if (stars < MIN_REPO_STARS) {
		return `The repository needs at least ${MIN_REPO_STARS} stars to be listed (it has ${stars}).`;
	}
	return null;
}
