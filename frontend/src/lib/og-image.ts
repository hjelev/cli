import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { SITE_ORIGIN } from './config';
import { truncate } from './seo';
import { stripEmoji } from './text';

// Build-time renderer for per-page 1200×630 share cards. Mirrors the look of
// public/og-image.png (terminal window, title bar, vim-style statusline) so a
// tool's card reads as part of the same site.

const WIDTH = 1200;
const HEIGHT = 630;

// Dark palette from global.css :root.
const C = {
	bgDeep: '#0f1013',
	bg: '#14151a',
	panel: '#1c1e24',
	border: '#2c3038',
	fg: '#e8e5dd',
	fgDim: '#8b9098',
	rust: '#f74c00',
	green: '#6fcf87',
	amber: '#e0a83a',
	ink: '#14151a',
};

// satori needs TTF/OTF/WOFF (not WOFF2); @fontsource ships .woff alongside.
const require = createRequire(import.meta.url);
const font = (weight: 400 | 700) =>
	fs.readFileSync(require.resolve(`@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${weight}-normal.woff`));
const FONTS = [
	{ name: 'JetBrains Mono', data: font(400), weight: 400 as const, style: 'normal' as const },
	{ name: 'JetBrains Mono', data: font(700), weight: 700 as const, style: 'normal' as const },
];

type Node = { type: string; props: Record<string, unknown> };
type Child = Node | string | false | null | undefined;

// Minimal hyperscript so this file needs no JSX setup.
function h(type: string, style: Record<string, unknown>, ...children: Child[]): Node {
	const kids = children.filter((child): child is Node | string => Boolean(child));
	return { type, props: { style, children: kids.length === 1 ? kids[0] : kids } };
}

// Same geometry as components/Logo.astro.
function logo(size: number): Node {
	const rect = (x: number, y: number, w: number, hgt: number, fill: string) =>
		({ type: 'rect', props: { x, y, width: w, height: hgt, rx: 3, fill } }) as Node;
	return {
		type: 'svg',
		props: {
			width: size,
			height: size,
			viewBox: '0 0 128 128',
			children: [
				{ type: 'rect', props: { width: 128, height: 128, rx: 20, fill: C.bgDeep } },
				{ type: 'rect', props: { x: 2, y: 2, width: 124, height: 124, rx: 18, fill: 'none', stroke: C.border, 'stroke-width': 4 } },
				rect(26, 19, 11, 11, C.green),
				rect(43, 19, 40, 11, C.fg),
				rect(26, 43, 60, 11, C.fgDim),
				rect(26, 67, 38, 11, C.fgDim),
				rect(26, 91, 16, 18, C.rust),
			],
		},
	};
}

export interface OgCard {
	command: string;
	title: string;
	subtitle: string;
	tags: string[];
	path: string;
	meta: string;
	// Shown verbatim in place of the #tags line (hub cards list tool names).
	list?: string;
	// The tool's logo URL; shown in place of the site logo when it loads.
	image?: string;
}

// Monospace characters that fit on the statusline beside the NORMAL block:
// (1100px inner width − 127px block − 96px padding) / 13.2px per char at 22px.
const STATUS_CHARS = 66;

// Shortens "~/cli.masoko.net/system-monitoring/btop" to fit `max` chars by
// eliding the middle segments ("~/cli.masoko.net/…/btop"), so the page's own
// name at the end stays visible; plain truncation only as a last resort.
function fitPath(text: string, max: number): string {
	if (text.length <= max) return text;
	const parts = text.split('/');
	while (parts.length > 2) {
		parts.splice(parts.length - 2, 1);
		const elided = [...parts.slice(0, -1), '…', parts[parts.length - 1]].join('/');
		if (elided.length <= max) return elided;
	}
	return truncate(text, Math.max(12, max));
}

const LOGO_BOX = 200;
// Rendered at 2× so the logo stays sharp after resvg rasterizes the card.
const LOGO_PX = LOGO_BOX * 2;

interface LoadedLogo {
	dataUri: string;
	// Light tile behind logos whose visible pixels are mostly dark, which would
	// vanish on the dark card; null when the logo is opaque and needs no tile.
	tile: string | null;
}

// Reads a logo from public/ (our own uploads) or the network, keeping the
// fetched bytes in .og-cache so a card-design change doesn't refetch them all.
export async function readLogoBytes(url: string): Promise<Buffer> {
	const local = url.startsWith(`${SITE_ORIGIN}/`) ? url.slice(SITE_ORIGIN.length) : url.startsWith('/') ? url : null;
	if (local) return fs.readFileSync(path.resolve('public', `.${decodeURIComponent(local.split(/[?#]/)[0])}`));

	const file = path.join(CACHE_DIR, `logo-${createHash('sha256').update(url).digest('hex')}.png`);
	try {
		const cached = fs.readFileSync(file);
		const now = new Date();
		fs.utimesSync(file, now, now);
		return cached;
	} catch {
		// cache miss
	}
	const response = await fetch(url, { signal: AbortSignal.timeout(15_000), redirect: 'follow' });
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	const bytes = Buffer.from(await response.arrayBuffer());
	try {
		fs.mkdirSync(CACHE_DIR, { recursive: true });
		fs.writeFileSync(file, bytes);
	} catch {
		// cache is best-effort
	}
	return bytes;
}

async function loadLogo(url: string): Promise<LoadedLogo> {
	const bytes = await readLogoBytes(url);
	// Normalize every format (SVG, WebP, GIF, JPEG…) to a square, padded PNG
	// that satori can embed; non-square logos are letterboxed, not cropped.
	const png = await sharp(bytes, { density: 300, animated: false })
		.resize(LOGO_PX, LOGO_PX, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.png()
		.toBuffer();

	// Alpha-weighted brightness of the visible pixels, from a small thumbnail.
	const { data } = await sharp(png).resize(32, 32).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
	let weight = 0;
	let light = 0;
	let transparent = 0;
	for (let i = 0; i < data.length; i += 4) {
		const alpha = data[i + 3] / 255;
		if (alpha < 0.5) transparent++;
		weight += alpha;
		light += alpha * (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]);
	}
	const brightness = weight > 0 ? light / weight : 0;
	const hasTransparency = transparent > data.length / 4 / 20;
	const tile = !hasTransparency ? null : brightness < 90 ? C.fg : C.panel;
	return { dataUri: `data:image/png;base64,${png.toString('base64')}`, tile };
}

function toolLogo({ dataUri, tile }: LoadedLogo): Node {
	const img = { type: 'img', props: { src: dataUri, width: tile ? 168 : LOGO_BOX, height: tile ? 168 : LOGO_BOX, style: { borderRadius: tile ? 0 : 24 } } } as Node;
	if (!tile) return img;
	return h(
		'div',
		{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: LOGO_BOX + 16, height: LOGO_BOX + 16, background: tile, border: `2px solid ${C.border}`, borderRadius: 28 },
		img,
	);
}

// Rendering is ~140ms per card and there's one per tool, so finished PNGs are
// kept in a content-addressed cache (restored between CI runs by deploy.yml).
// The key covers this file's source and the renderer versions, so changing the
// card design or upgrading satori/resvg invalidates it automatically.
const CACHE_DIR = path.resolve('.og-cache');
const RENDERER_ID = (() => {
	const read = (p: string) => {
		try {
			return fs.readFileSync(p, 'utf8');
		} catch {
			return String(Math.random()); // unknown → never reuse
		}
	};
	const version = (pkg: string) => read(require.resolve(`${pkg}/package.json`)).match(/"version":\s*"([^"]+)"/)?.[1];
	return [read(path.resolve('src/lib/og-image.ts')), version('satori'), version('@resvg/resvg-js')].join('\0');
})();

export async function renderOgImage(card: OgCard): Promise<Buffer> {
	const key = createHash('sha256').update(RENDERER_ID).update(JSON.stringify(card)).digest('hex');
	const file = path.join(CACHE_DIR, `${key}.png`);
	try {
		const cached = fs.readFileSync(file);
		// Refresh mtime so deploy.yml's prune step keeps entries still in use.
		const now = new Date();
		fs.utimesSync(file, now, now);
		return cached;
	} catch {
		// cache miss
	}
	let logo: LoadedLogo | undefined;
	let logoFailed = false;
	if (card.image) {
		try {
			logo = await loadLogo(card.image);
		} catch (error) {
			logoFailed = true;
			console.warn(`[og] logo for "${card.title}" not used (${card.image}): ${(error as Error).message}`);
		}
	}
	const png = await renderCard(card, logo);
	// Don't cache a card whose logo failed to load (often a transient network
	// error), so the next build tries again.
	if (logoFailed) return png;
	try {
		fs.mkdirSync(CACHE_DIR, { recursive: true });
		fs.writeFileSync(file, png);
	} catch {
		// cache is best-effort
	}
	return png;
}

// The embedded font only covers Latin; drop emoji so they don't render as tofu.
async function renderCard(card: OgCard, toolLogoImage?: LoadedLogo): Promise<Buffer> {
	// Tool names fit in 40 chars; hub titles ("Disk usage analyzers: modern
	// alternatives to du and df") get a smaller size and two lines.
	const title = truncate(stripEmoji(card.title), 64);
	const titleSize = title.length > 40 ? 52 : title.length > 26 ? 64 : title.length > 14 ? 84 : 104;
	const tags = card.list ?? card.tags.slice(0, 5).map((tag) => `#${tag.toLowerCase().replace(/\s+/g, '-')}`).join(' ');

	const tree = h(
		'div',
		{ width: WIDTH, height: HEIGHT, display: 'flex', padding: 48, background: C.bgDeep, fontFamily: 'JetBrains Mono' },
		h(
			'div',
			{ display: 'flex', flexDirection: 'column', width: WIDTH - 96, height: HEIGHT - 96, background: C.bg, border: `2px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' },
			// title bar
			h(
				'div',
				{ display: 'flex', flexShrink: 0, padding: '20px 28px', background: C.panel, borderBottom: `2px solid ${C.border}`, fontSize: 26 },
				h('span', { color: C.green }, 'visitor@cli.masoko.net'),
				h('span', { color: C.fgDim }, `:~$ ${truncate(card.command, 40)}`),
			),
			// body
			h(
				'div',
				{ display: 'flex', flex: 1, minHeight: 0, alignItems: 'center', padding: '0 56px' },
				h(
					'div',
					{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, paddingRight: 40 },
					h('div', { fontSize: titleSize, fontWeight: 700, color: C.fg, lineHeight: 1.1 }, title),
					h('div', { marginTop: 24, fontSize: 30, color: C.fgDim, lineHeight: 1.35 }, truncate(stripEmoji(card.subtitle), 110)),
					tags && h('div', { marginTop: 24, fontSize: 28, color: C.green }, truncate(tags, 44)),
				),
				h('div', { display: 'flex', flexShrink: 0 }, toolLogoImage ? toolLogo(toolLogoImage) : logo(LOGO_BOX)),
			),
			// statusline
			h(
				'div',
				{ display: 'flex', flexShrink: 0, alignItems: 'center', height: 48, borderTop: `2px solid ${C.border}`, fontSize: 22 },
				h('div', { display: 'flex', alignItems: 'center', height: '100%', padding: '0 24px', background: C.amber, color: C.ink, fontWeight: 700 }, 'NORMAL'),
				h('div', { display: 'flex', flex: 1, minWidth: 0, padding: '0 24px', color: C.green, whiteSpace: 'nowrap', overflow: 'hidden' }, fitPath(card.path, STATUS_CHARS - card.meta.length)),
				h('div', { display: 'flex', flexShrink: 0, padding: '0 24px', color: C.fgDim, whiteSpace: 'nowrap' }, card.meta),
			),
		),
	);

	const svg = await satori(tree as Parameters<typeof satori>[0], { width: WIDTH, height: HEIGHT, fonts: FONTS });
	return new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();
}
