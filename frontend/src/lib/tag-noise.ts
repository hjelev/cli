// Tag hygiene shared by the site (tag-filter.ts) and the GitHub topic sync
// (scripts/sync-github-tags.ts), so a cleaned-up tag doesn't come back on the
// next sync. Plain module, no `astro:content` import, so scripts can load it.

// Repo topics that say nothing about what a tool does: events, memes and
// project in-jokes. Never shown and never get a tag page.
export const NOISE_TAGS = new Set([
	'hacktoberfest',
	'awesome',
	'stargazers',
	'excitement',
	'ravishing',
	'built-at-rc',
	'crustacean',
	'molty',
	'grindhouse',
	'segv',
	'segv-license',
	'deepseek-harness',
	'dsh-plugin',
	'dsh-skill',
]);

// Spellings folded into one canonical tag, so they share a single tag page.
// (Language aliases like golang/rust-lang fold into the language, which then
// hides the tag as redundant with the language page.)
export const TAG_ALIASES: Record<string, string> = {
	golang: 'go',
	'rust-lang': 'rust',
	rustlang: 'rust',
	k8s: 'kubernetes',
	'coding-agent': 'coding-agents',
	'ai-agent': 'ai-agents',
	filemanager: 'file-manager',
	commandline: 'command-line',
	'commandline-tool': 'command-line-tool',
	'commandline-interface': 'command-line-interface',
};

// Lowercase, kebab-case and alias a tag; null when it is noise.
export function normalizeTag(tag: string): string | null {
	const kebab = tag
		.trim()
		.toLowerCase()
		.replace(/\s+/g, '-');
	if (!kebab) return null;
	const canonical = TAG_ALIASES[kebab] ?? kebab;
	return NOISE_TAGS.has(canonical) ? null : canonical;
}

// Normalized, de-duplicated tag list in original order.
export function normalizeTags(tags: string[]): string[] {
	const out: string[] = [];
	for (const tag of tags) {
		const normalized = normalizeTag(tag);
		if (normalized && !out.includes(normalized)) out.push(normalized);
	}
	return out;
}
