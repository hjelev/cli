// Uploaded SVGs are served from the site's own origin, so one opened directly
// in a signed-in tab could run script with access to the visitor's GitHub
// token. Logos and screenshots never need active content, so reject anything
// that could run script or pull in other documents.

const BANNED: Array<[RegExp, string]> = [
	[/<script\b/i, '<script> element'],
	[/<foreignObject\b/i, '<foreignObject> element'],
	[/<(iframe|embed|object|handler|listener)\b/i, 'embedded document or handler element'],
	[/<!ENTITY\b/i, 'XML entity declaration'],
	[/<\?xml-stylesheet\b/i, 'external stylesheet'],
	[/[\s"'/]on[a-z]+\s*=/i, 'event handler attribute (on...=)'],
	[/(javascript|vbscript)\s*:/i, 'script URL'],
	[/@import\b/i, 'CSS @import'],
];

// Links and image references may only point inside the file or embed a
// raster image.
const HREF_RE = /\bhref\s*=\s*(["'])(.*?)\1/gis;
const SAFE_HREF_RE = /^(#|data:image\/(png|jpe?g|gif|webp);)/i;

export function findSvgProblems(svg: string): string[] {
	const problems = BANNED.filter(([re]) => re.test(svg)).map(([, label]) => label);
	for (const [, , href] of svg.matchAll(HREF_RE)) {
		if (!SAFE_HREF_RE.test(href.trim())) {
			problems.push(`link to "${href.length > 60 ? `${href.slice(0, 60)}…` : href}"`);
		}
	}
	return problems;
}
