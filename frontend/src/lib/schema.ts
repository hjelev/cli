import { z } from 'zod';

// Plain module (no `astro:content` import) so it can be shared between the
// server-side content collection config and client-side form validation —
// `astro:content` itself is server-only and breaks the browser bundle.
export const CATEGORIES = [
	'File Management',
	'Backup, Sync & Transfer',
	'Shell & Terminal',
	'Search',
	'System Monitoring',
	'Productivity',
	'Notes & Documents',
	'Development Tools',
	'HTTP & API Clients',
	'Git',
	'Networking',
	'SSH & Remote Access',
	'Email, Chat & Feeds',
	'Text Editors',
	'Music & Audio',
	'Video & Images',
	'Security',
	'DevOps & Cloud',
	'Data Processing',
	'Databases & SQL',
	'Logs',
	'Fun & Eye Candy',
	'AI',
	'Utilities & Other',
] as const;

export const INSTALL_METHODS = [
	'cargo',
	'brew',
	'apt',
	'dnf',
	'rpm',
	'yum',
	'zypper',
	'apk',
	'pacman',
	'aur',
	'emerge',
	'xbps',
	'npm',
	'pip',
	'uv',
	'pipx',
	'conda',
	'go',
	'gem',
	'nix',
	'docker',
	'script',
	'powershell',
	'eget',
	'snap',
	'flatpak',
	'binary',
	'port',
	'pkg',
	'pkgin',
	'scoop',
	'choco',
	'winget',
	'other',
] as const;

const installMethodSchema = z.object({
	method: z.enum(INSTALL_METHODS),
	command: z.string().min(1),
});

// User-contributed feedback, appended to a tool's .md frontmatter by the
// Worker (see worker/src/index.ts). `user` is the commenter's verified GitHub
// login, `date` an ISO-8601 timestamp.
export const commentSchema = z.object({
	user: z.string(),
	body: z.string(),
	date: z.string(),
});

// Listing URLs end up as href/src attributes, so only allow web URLs:
// z.url() alone also accepts javascript: and data:.
const webUrl = z.url({ protocol: /^https?$/ });

export const toolSchema = z.object({
	name: z.string(),
	category: z.enum(CATEGORIES),
	short_description: z.string(),
	description: z.string(),
	repository_url: webUrl,
	website: webUrl.optional(),
	author: z.string(),
	license: z.string(),
	language: z.string(),
	installation: z.array(installMethodSchema).min(1),
	platforms: z.array(z.string()),
	tags: z.array(z.string()),
	media: webUrl.optional(),
	logo: webUrl.optional(),
	// ISO YYYY-MM-DD date the tool's content was last changed. Stamped on
	// submission; preserved (never bumped) by the comments Worker path.
	updated: z.string().optional(),
	comments: z.array(commentSchema).optional().default([]),
	// Repo-host-derived stats (GitHub or Codeberg), refreshed daily by
	// scripts/sync-github-stats.ts (see .github/workflows/sync-github-stats.yml).
	repo_stars: z.number().int().min(0).optional(),
	repo_stars_recent: z.number().int().min(0).optional(), // stars gained in the last 14 days ("trending"); absent when the host can't tell (Codeberg)
	repo_updated: z.string().optional(), // ISO YYYY-MM-DD, repo's last push date
	repo_created: z.string().optional(), // ISO YYYY-MM-DD, repo creation date
	repo_release: z.string().optional(), // latest release tag name, e.g. "v1.2.3"; falls back to the latest git tag if the repo has no releases
	repo_release_date: z.string().optional(), // ISO YYYY-MM-DD, publish date of the release (or commit date of the fallback tag)
	repo_badge: z.boolean().optional(), // true when the repo's README links back to this listing (see lib/badge.ts)
});

// What the submission form produces: everything except the feedback fields
// and repo-synced stats, which only the Worker / sync script write. Types
// are derived, never re-declared by hand.
export const toolFormSchema = toolSchema.omit({
	updated: true,
	comments: true,
	repo_stars: true,
	repo_stars_recent: true,
	repo_updated: true,
	repo_created: true,
	repo_release: true,
	repo_release_date: true,
	repo_badge: true,
});
export type ToolFormData = z.infer<typeof toolFormSchema>;

// Fields an edit must carry forward from the existing file rather than
// collect via the form — the form only ever produces `ToolFormData`.
export type PreservedToolFields = Pick<
	z.infer<typeof toolSchema>,
	'comments' | 'repo_stars' | 'repo_stars_recent' | 'repo_updated' | 'repo_created' | 'repo_release' | 'repo_release_date' | 'repo_badge'
>;

// Per-category metadata, keyed by slugified category name (see content/categories/*.md).
// Deliberately minimal — a category page shows just one blurb, unlike a tool's many fields.
export const categorySchema = z.object({
	description: z.string().min(1),
});
export type CategoryFormData = z.infer<typeof categorySchema>;

// Per-language metadata, keyed by slugified language name (see content/languages/*.md).
// `language` itself is free text (not an enum like CATEGORIES), so entries are
// keyed by whatever slug the tools collection produces, not a fixed list.
export const languageSchema = z.object({
	description: z.string().min(1),
});
export type LanguageFormData = z.infer<typeof languageSchema>;
