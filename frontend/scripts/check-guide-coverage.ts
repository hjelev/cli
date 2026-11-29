// Reports gaps between the tool listings and the hand-curated guides in
// src/lib/guides.ts, so new submissions don't silently end up with no
// SEE ALSO links:
//   - tools that appear in no alternative or collection
//   - tools missing from a collection that promises to list a whole category
//   - guides with duplicate ids or fewer than MIN_GUIDE_TOOLS tools
//
//   npx tsx scripts/check-guide-coverage.ts            # report, always exit 0
//   npx tsx scripts/check-guide-coverage.ts --strict   # exit 1 on any problem
//
// In GitHub Actions each problem is also printed as a ::warning:: annotation.

import { loadAllTools } from './lib/load-tool.ts';
import { ALTERNATIVES, COLLECTIONS, type Guide } from '../src/lib/guides.ts';

const MIN_GUIDE_TOOLS = 3;

// Collections whose intro claims to cover every tool in a category.
const COMPLETE_COLLECTIONS: Record<string, string> = {
	'terminal-text-editors': 'Text Editors',
	'terminal-games': 'Games & Fun',
};

const strict = process.argv.includes('--strict');
const inCI = process.env.GITHUB_ACTIONS === 'true';

const tools = loadAllTools();
const guides: { kind: string; guide: Guide }[] = [
	...ALTERNATIVES.map((guide) => ({ kind: 'alternative', guide })),
	...COLLECTIONS.map((guide) => ({ kind: 'collection', guide })),
];

const problems: string[] = [];
const report = (message: string) => {
	problems.push(message);
	if (inCI) console.log(`::warning title=Guide coverage::${message}`);
};

const listed = new Set(guides.flatMap(({ guide }) => guide.tools));
const toolIds = new Set(tools.map(({ id }) => id));

for (const { kind, guide } of guides) {
	const seen = new Set<string>();
	for (const id of guide.tools) {
		if (!toolIds.has(id)) report(`${kind} "${guide.slug}" lists unknown tool "${id}"`);
		if (seen.has(id)) report(`${kind} "${guide.slug}" lists "${id}" twice`);
		seen.add(id);
	}
	if (seen.size < MIN_GUIDE_TOOLS) {
		report(`${kind} "${guide.slug}" has ${seen.size} tool(s); keep at least ${MIN_GUIDE_TOOLS}`);
	}
}

for (const [slug, category] of Object.entries(COMPLETE_COLLECTIONS)) {
	const collection = COLLECTIONS.find((guide) => guide.slug === slug);
	if (!collection) {
		report(`COMPLETE_COLLECTIONS names unknown collection "${slug}"`);
		continue;
	}
	for (const { id } of tools.filter(({ tool, id }) => tool.category === category && !collection.tools.includes(id))) {
		report(`"${id}" is in category "${category}" but missing from collection "${slug}"`);
	}
}

const unlisted = tools.filter(({ id }) => !listed.has(id)).map(({ id }) => id);
for (const id of unlisted) report(`"${id}" is not in any alternative or collection`);

console.log(
	`${tools.length} tools, ${ALTERNATIVES.length} alternatives, ${COLLECTIONS.length} collections — ` +
		`${tools.length - unlisted.length} tools covered, ${unlisted.length} unlisted.`,
);
if (!inCI) for (const message of problems) console.log(`  - ${message}`);
if (problems.length === 0) console.log('No problems found.');
if (strict && problems.length > 0) process.exit(1);
