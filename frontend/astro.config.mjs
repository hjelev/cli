// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { getThinListingPaths } from './scripts/lib/thin-listings.ts';
import { getSitemapLastmods } from './scripts/lib/sitemap-lastmod.ts';

const SITE = 'https://cli.masoko.net';

// Tag/category/language pages with too few listings are marked noindex (see
// BaseLayout.astro) — keep the sitemap consistent by excluding the same URLs.
const thinPaths = getThinListingPaths();
const lastmods = getSitemapLastmods();

// Pages that are noindex for other reasons: the OAuth landing page, the
// submit form and every edit form (/tools/x/edit/, /categories/x/edit/, …).
/** @param {string} pathname */
const isFormPage = (pathname) =>
	pathname.startsWith('/auth/') ||
	pathname === '/submit/' ||
	// /<section>/<slug>/edit/ only: /tools/edit/ is the listing for the `edit` tool.
	/^\/[^/]+\/[^/]+\/edit\/$/.test(pathname);

// Page 2 and up of the home, tag index, category, language and tag listings.
// They repeat cards whose tool pages are already in the sitemap, and take crawl
// budget from them. Tool and guide slugs may be plain numbers, so those
// sections are deliberately not matched.
/** @param {string} pathname */
const isPaginatedPage = (pathname) =>
	/^\/(?:(?:tags\/)?|(?:categories|languages|tags)\/[^/]+\/)\d+\/$/.test(pathname);

// Any other page that ended up noindex (e.g. tag pages below
// MIN_INDEXABLE_TAG_LISTINGS): the sitemap runs after the HTML is written, so
// read the page's robots meta instead of repeating each page's rule here.
const OUT_DIR = new URL('./dist/', import.meta.url);
/** @param {string} pathname */
const isNoindexPage = (pathname) => {
	try {
		const html = fs.readFileSync(new URL(`.${pathname}index.html`, OUT_DIR), 'utf8');
		return /<meta name="robots" content="noindex/.test(html);
	} catch {
		return false;
	}
};

// https://astro.build/config
export default defineConfig({
	site: SITE,
	// Every page is emitted as <dir>/index.html and the host 301s the
	// slash-less form, so make the canonical URL the one with the slash.
	trailingSlash: 'always',
	// Retired or renamed categories and collections point at the page that now
	// covers the same tools, so old links and search results keep working.
	redirects: {
		'/categories/directory-listing/': '/alternatives/ls/',
		'/categories/disk-usage/': '/alternatives/du/',
		// Renamed categories (2026-12).
		'/categories/email-messaging/': '/categories/email-chat-feeds/',
		'/categories/media-entertainment/': '/categories/video-images/',
		'/categories/games-fun/': '/categories/fun-eye-candy/',
		// Split into json-tools and csv-spreadsheet-tools; the category covers both.
		'/collections/json-csv-data-tools/': '/categories/data-processing/',
		// Removed listing that still ranks in search: a database client, so send
		// visitors to the other database clients.
		'/tools/dbdelve/': '/alternatives/dbeaver/',
		// Tag spellings folded together by lib/tag-noise.ts.
		'/tags/golang/': '/languages/go/',
		'/tags/rust-lang/': '/languages/rust/',
		'/tags/rustlang/': '/languages/rust/',
		'/tags/k8s/': '/tags/kubernetes/',
		'/tags/coding-agent/': '/tags/coding-agents/',
		'/tags/commandline/': '/tags/command-line/',
		'/tags/filemanager/': '/tags/file-manager/',
		'/tags/hacktoberfest/': '/',
	},
	integrations: [
		sitemap({
			filter: (page) => {
				const { pathname } = new URL(page);
				return (
					!isFormPage(pathname) &&
					!isPaginatedPage(pathname) &&
					!thinPaths.some((thinPath) => pathname.startsWith(thinPath)) &&
					!isNoindexPage(pathname)
				);
			},
			serialize: (item) => {
				const lastmod = lastmods.get(new URL(item.url).pathname);
				return lastmod ? { ...item, lastmod } : item;
			},
		}),
	],
});
