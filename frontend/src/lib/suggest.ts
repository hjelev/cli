import { WORKER_URL } from './config';
import type { RepoHost } from './github-repo';
import { CATEGORIES } from './schema';

export interface ListingSuggestion {
	description: string;
	category: string;
}

// Client for the Worker's /suggest endpoint, which drafts a description and
// category with Workers AI. Repo owner only, enforced by the Worker.
export async function fetchListingSuggestion(
	token: string,
	host: RepoHost,
	owner: string,
	repo: string,
): Promise<ListingSuggestion> {
	const res = await fetch(`${WORKER_URL}/suggest`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ token, host, owner, repo, categories: CATEGORIES }),
		signal: AbortSignal.timeout(30_000),
	});
	if (!res.ok) throw new Error('Could not generate a suggestion.');
	return (await res.json()) as ListingSuggestion;
}
