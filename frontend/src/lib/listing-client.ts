// Browser-side listing helpers shared by the home page's search and the
// category pages' filters: the search index, card rendering and sort orders.
import { VERIFIED_TITLE } from './badge';
import { MAX_CARD_TAGS } from './config';
import { formatAge } from './repo-age';
import { RECENT_STARS_TITLE, formatRecentStars } from './trending';

// One entry of /api/search-index.json, which is in recently-updated order.
export interface ToolIndexEntry {
	id: string;
	name: string;
	short: string;
	category: string;
	language: string;
	tags: string[];
	logo: string | null;
	stars: number | null;
	recent: number | null;
	created: string | null;
	verified: boolean;
	comments: number;
	commented: string | null;
	search: string;
}

// The full index is only downloaded once the user engages with search or
// filters (click, tap or focus), so plain browsing stays lightweight.
let toolsPromise: Promise<ToolIndexEntry[]> | null = null;
export function loadTools(): Promise<ToolIndexEntry[]> {
	toolsPromise ??= fetch('/api/search-index.json')
		.then((res) => {
			if (!res.ok) throw new Error(`search index: HTTP ${res.status}`);
			return res.json() as Promise<ToolIndexEntry[]>;
		})
		.catch((error) => {
			toolsPromise = null; // allow a retry on the next interaction
			throw error;
		});
	return toolsPromise;
}

// Start the download as soon as the user reaches for one of `elements`.
export function prefetchToolsOn(elements: Iterable<HTMLElement>): void {
	const prefetch = () => void loadTools().catch(() => {});
	for (const el of elements) {
		for (const type of ['focus', 'pointerdown'] as const) {
			el.addEventListener(type, prefetch, { once: true, passive: true });
		}
	}
}

export const byStars = (a: ToolIndexEntry, b: ToolIndexEntry): number => (b.stars ?? -1) - (a.stars ?? -1);
// Same order as sortByTrending() in lib/tools.ts.
export const byTrending = (a: ToolIndexEntry, b: ToolIndexEntry): number =>
	(b.recent ?? -1) - (a.recent ?? -1) || byStars(a, b);

const compactNumber = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });

function span(className: string, text: string, title?: string): HTMLSpanElement {
	const el = document.createElement('span');
	if (className) el.className = className;
	el.textContent = text;
	if (title) el.title = title;
	return el;
}

// keep in sync with ToolCard.astro — builds the same markup from the search index.
export function renderCard(tool: ToolIndexEntry): HTMLLIElement {
	const li = document.createElement('li');
	li.className = 'tool-card';
	li.dataset.category = tool.category;
	li.dataset.language = tool.language;

	const a = document.createElement('a');
	a.href = `/tools/${tool.id}/`;

	if (tool.logo) {
		const img = document.createElement('img');
		img.className = 'tool-logo';
		img.src = tool.logo;
		img.alt = '';
		img.width = 52;
		img.height = 52;
		img.loading = 'lazy';
		a.append(img);
	} else {
		const monogram = span('tool-logo', tool.name.slice(0, 1));
		monogram.ariaHidden = 'true';
		a.append(monogram);
	}

	const text = document.createElement('div');
	text.className = 'tool-text';

	const name = document.createElement('div');
	name.className = 'tool-name';
	const h2 = document.createElement('h2');
	h2.textContent = tool.name;
	name.append(h2);
	if (tool.verified) name.append(span('badge-verified', '✓ verified', VERIFIED_TITLE));

	const desc = document.createElement('p');
	desc.textContent = tool.short;

	const meta = document.createElement('div');
	meta.className = 'tool-meta';
	meta.append(span('', tool.language), span('', tool.category));
	if (tool.created) meta.append(span('', formatAge(tool.created), `Created ${tool.created.slice(0, 10)}`));
	if (tool.comments > 0) meta.append(span('comment-count', `${tool.comments} comment${tool.comments === 1 ? '' : 's'}`));

	const tags = document.createElement('ul');
	tags.className = 'tags';
	for (const tag of tool.tags.slice(0, MAX_CARD_TAGS)) {
		const tagLi = document.createElement('li');
		tagLi.textContent = tag;
		tags.append(tagLi);
	}
	if (tool.tags.length > MAX_CARD_TAGS) {
		const moreLi = document.createElement('li');
		moreLi.className = 'more';
		moreLi.textContent = `+${tool.tags.length - MAX_CARD_TAGS}`;
		tags.append(moreLi);
	}
	meta.append(tags);

	text.append(name, desc, meta);
	a.append(text);

	if (tool.stars !== null) {
		const stats = document.createElement('div');
		stats.className = 'tool-stats';
		stats.append(span('badge-stars', `★ ${compactNumber.format(tool.stars)}`, `${tool.stars} stars`));
		if (tool.recent) stats.append(span('badge-trending', formatRecentStars(tool.recent), RECENT_STARS_TITLE(tool.recent)));
		a.append(stats);
	}

	li.append(a);
	return li;
}
