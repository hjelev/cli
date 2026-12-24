import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderOgImage, type OgCard } from '../../../lib/og-image';
import { ALTERNATIVES, COLLECTIONS, resolveGuideTools } from '../../../lib/guides';
import { CATEGORIES } from '../../../lib/schema';
import { slugify } from '../../../lib/slug';
import { sortForListing } from '../../../lib/tools';

// Share cards for the hub pages: /og/<section>/<slug>.png for every
// alternatives, collection, category and language page (og/tools/ has its own
// route); pages point at them with hubOgImage() from lib/seo.
type Section = 'alternatives' | 'collections' | 'categories' | 'languages';

const names = (tools: { data: { name: string } }[]) => ({
	tags: [],
	list: tools.slice(0, 4).map((tool) => tool.data.name).join(' · '),
});

const toolCount = (count: number) => `${count} tool${count === 1 ? '' : 's'}`;

export const getStaticPaths = (async () => {
	const tools = await getCollection('tools');
	const categoryEntries = await getCollection('categories');
	const languageEntries = await getCollection('languages');
	const paths: { params: { section: Section; file: string }; props: { card: OgCard } }[] = [];
	const add = (section: Section, slug: string, card: Omit<OgCard, 'command' | 'path'>, command: string) =>
		paths.push({
			params: { section, file: `${slug}.png` },
			props: { card: { ...card, command, path: `~/cli.masoko.net/${section}/${slug}` } },
		});

	for (const guide of ALTERNATIVES) {
		const list = resolveGuideTools(guide, tools);
		add('alternatives', guide.slug, { title: guide.title, subtitle: guide.intro, ...names(list), meta: toolCount(list.length) }, `alternatives ${guide.replaces}`);
	}
	for (const guide of COLLECTIONS) {
		const list = resolveGuideTools(guide, tools);
		add('collections', guide.slug, { title: guide.title, subtitle: guide.intro, ...names(list), meta: toolCount(list.length) }, `ls collections/${guide.slug}`);
	}
	for (const category of CATEGORIES) {
		const list = sortForListing(tools.filter((tool) => tool.data.category === category));
		if (list.length === 0) continue;
		const slug = slugify(category);
		const description = categoryEntries.find((entry) => entry.id === slug)?.data.description ?? `${category} command-line tools.`;
		add('categories', slug, { title: `${category} CLI tools`, subtitle: description, ...names(list), meta: toolCount(list.length) }, `ls categories/${slug}`);
	}
	const languagesBySlug = new Map<string, string>();
	for (const tool of tools) if (!languagesBySlug.has(slugify(tool.data.language))) languagesBySlug.set(slugify(tool.data.language), tool.data.language);
	for (const [slug, language] of languagesBySlug) {
		const list = sortForListing(tools.filter((tool) => slugify(tool.data.language) === slug));
		const description = languageEntries.find((entry) => entry.id === slug)?.data.description ?? `Command-line tools written in ${language}.`;
		add('languages', slug, { title: `CLI tools written in ${language}`, subtitle: description, ...names(list), meta: toolCount(list.length) }, `ls languages/${slug}`);
	}
	return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ card: OgCard }> = async ({ props }) => {
	const png = await renderOgImage(props.card);
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
