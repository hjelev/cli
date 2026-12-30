// Icon tiles for categories, collections and alternatives, on a 64x64 grid.
// Every tile is a solid color with one bold, light shape on it, so it reads the
// same in light and dark mode and still works at 20px in the category sidebar.
// There are three kinds:
//   logo()  a real product, on its brand color
//   type()  a command: something you type or see when using it, set in mono
//   glyph() a topic: one simple shape, colored by subject (see HUES)
// Rendered by TileIcon.astro and CategoryNav.astro.

import {
	siApple,
	siCurl,
	siDbeaver,
	siDocker,
	siGit,
	siGithub,
	siGitlab,
	siGooglecalendar,
	siKubernetes,
	siLens,
	siLinux,
	siMacpaw,
	siMarkdown,
	siNvidia,
	siObsidian,
	siPostman,
	siSpotify,
	siThunderbird,
	siTmux,
	siVim,
	siWetransfer,
	siWireshark,
} from 'simple-icons';

export type TileKind = 'category' | 'collection' | 'alternative';

interface Hue {
	bg: string;
	ink: string;
	soft: string;
}

interface Logo {
	hex: string;
	path: string;
}

// `ink` draws the main shape, `soft` a supporting one, and `bg` cuts details
// out of either.
const HUES = {
	// the shell itself, and every classic command
	pine: { bg: '#1a4434', ink: '#f0f6f2', soft: '#74dba6' },
	// files, text and documents
	amber: { bg: '#c57a00', ink: '#ffffff', soft: '#ffdc97' },
	// personal organization and git
	rust: { bg: '#d4480c', ink: '#ffffff', soft: '#ffc4a3' },
	// monitoring
	green: { bg: '#1a8452', ink: '#ffffff', soft: '#a9ebc8' },
	// data
	teal: { bg: '#0c7f86', ink: '#ffffff', soft: '#9ce4e4' },
	// networks and cloud
	blue: { bg: '#2b69dc', ink: '#ffffff', soft: '#b4d0ff' },
	// code and AI
	violet: { bg: '#7450d6', ink: '#ffffff', soft: '#d2c3ff' },
	// media and fun
	magenta: { bg: '#c23a84', ink: '#ffffff', soft: '#ffc1de' },
	// security
	crimson: { bg: '#bf324b', ink: '#ffffff', soft: '#ffbfc8' },
	// hardware and system odds and ends
	slate: { bg: '#52665c', ink: '#ffffff', soft: '#c2d3ca' },
} satisfies Record<string, Hue>;

const DARK_INK = '#10211a';
// Stands out against pine: a removed line, a busy meter, a selection pointer.
const EMBER = '#ff8a57';

// Shared with LanguageTile.astro.
export const TILE_FRAME = `<rect x="1" y="1" width="62" height="62" rx="12" fill="var(--bg-deep)" stroke="var(--border)" stroke-width="2" />`;

/* ---------- building blocks ---------- */

// The faint edge keeps near-black tiles (GitHub, Apple) visible in dark mode.
const tile = (bg: string, art: string) =>
	`<rect width="64" height="64" rx="14" fill="${bg}" /><rect x="0.5" y="0.5" width="63" height="63" rx="13.5" fill="none" stroke="#fff" stroke-opacity="0.12" />${art}`;

const glyph = (hue: keyof typeof HUES, draw: (hue: Hue) => string) => tile(HUES[hue].bg, draw(HUES[hue]));

const stroke = (color: string, d: string, width = 5.5) =>
	`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" />`;

const fill = (color: string, d: string) => `<path d="${d}" fill="${color}" />`;

const dot = (color: string, cx: number, cy: number, r: number) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" />`;

const box = (color: string, x: number, y: number, width: number, height: number, rx: number) =>
	`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="${color}" />`;

const mark = (color: string, { path }: Logo, x: number, y: number, size: number) =>
	`<path d="${path}" fill="${color}" transform="translate(${x} ${y}) scale(${size / 24})" />`;

// Four-pointed sparkle, the usual sign for generative AI.
const sparkle = (color: string, cx: number, cy: number, r: number) => {
	const c = r * 0.18;
	const e = r * 0.36;
	return fill(
		color,
		`M${cx} ${cy - r}C${cx + c} ${cy - e} ${cx + e} ${cy - c} ${cx + r} ${cy}C${cx + e} ${cy + c} ${cx + c} ${cy + e} ${cx} ${cy + r}C${cx - c} ${cy + e} ${cx - e} ${cy + c} ${cx - r} ${cy}C${cx - e} ${cy - c} ${cx - c} ${cy - e} ${cx} ${cy - r}Z`,
	);
};

// Bitmap art: one string per row, '#' for a filled cell.
const pixels = (color: string, rows: string[], x: number, y: number, cell: number) =>
	fill(
		color,
		rows
			.flatMap((row, i) =>
				[...row.matchAll(/#+/g)].map((run) => `M${x + run.index * cell} ${y + i * cell}h${run[0].length * cell}v${cell}h-${run[0].length * cell}z`),
			)
			.join(''),
	);

function whiteContrast(hex: string): number {
	const [r, g, b] = [0, 2, 4].map((i) => {
		const c = parseInt(hex.slice(i, i + 2), 16) / 255;
		return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

// White logo on the brand color, or dark on the bright ones (Spotify, Linux).
const logo = (icon: Logo, { bg = icon.hex, size = 38 } = {}) =>
	tile(`#${bg}`, mark(whiteContrast(bg) < 2.2 ? DARK_INK : '#fff', icon, 32 - size / 2, 32 - size / 2, size));

const escapeXml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Mono text sized to fill the tile. Letters and digits take the ink color and
// punctuation the soft one, like a syntax highlighter would. Pass two lines to
// stack them.
const type = (text: string | [string, string], hue: keyof typeof HUES = 'pine') => {
	const { bg, ink, soft } = HUES[hue];
	const lines = Array.isArray(text) ? text : [text];
	const size = Math.min(lines.length > 1 ? 27 : 35, 82 / Math.max(...lines.map((line) => line.length)));
	const step = size * 0.92;
	const first = 32 + size * 0.35 - ((lines.length - 1) * step) / 2;
	return tile(
		bg,
		lines
			.map((line, i) => {
				const spans = line.replace(/[a-z0-9]+|[^a-z0-9]+/gi, (run) => `<tspan fill="${/[a-z0-9]/i.test(run) ? ink : soft}">${escapeXml(run)}</tspan>`);
				return `<text class="tile-type" x="32" y="${(first + i * step).toFixed(2)}" text-anchor="middle" font-size="${size.toFixed(2)}">${spans}</text>`;
			})
			.join(''),
	);
};

/* ---------- logos simple-icons no longer ships ---------- */

// Paths from simple-icons 11 (OpenAI: 13); later versions no longer include them.
const EXCEL: Logo = { hex: '217346', path: 'M23 1.5q.41 0 .7.3.3.29.3.7v19q0 .41-.3.7-.29.3-.7.3H7q-.41 0-.7-.3-.3-.29-.3-.7V18H1q-.41 0-.7-.3-.3-.29-.3-.7V7q0-.41.3-.7Q.58 6 1 6h5V2.5q0-.41.3-.7.29-.3.7-.3zM6 13.28l1.42 2.66h2.14l-2.38-3.87 2.34-3.8H7.46l-1.3 2.4-.05.08-.04.09-.64-1.28-.66-1.29H2.59l2.27 3.82-2.48 3.85h2.16zM14.25 21v-3H7.5v3zm0-4.5v-3.75H12v3.75zm0-5.25V7.5H12v3.75zm0-5.25V3H7.5v3zm8.25 15v-3h-6.75v3zm0-4.5v-3.75h-6.75v3.75zm0-5.25V7.5h-6.75v3.75zm0-5.25V3h-6.75v3Z' };
const WORD: Logo = { hex: '2B579A', path: 'M23.004 1.5q.41 0 .703.293t.293.703v19.008q0 .41-.293.703t-.703.293H6.996q-.41 0-.703-.293T6 21.504V18H.996q-.41 0-.703-.293T0 17.004V6.996q0-.41.293-.703T.996 6H6V2.496q0-.41.293-.703t.703-.293zM6.035 11.203l1.442 4.735h1.64l1.57-7.876H9.036l-.937 4.653-1.325-4.5H5.38l-1.406 4.523-.938-4.675H1.312l1.57 7.874h1.641zM22.5 21v-3h-15v3zm0-4.5v-3.75H12v3.75zm0-5.25V7.5H12v3.75zm0-5.25V3h-15v3Z' };
const POWERPOINT: Logo = { hex: 'B7472A', path: 'M13.5 1.5q1.453 0 2.795.375 1.342.375 2.508 1.06 1.166.686 2.12 1.641.956.955 1.641 2.121.686 1.166 1.061 2.508Q24 10.547 24 12q0 1.453-.375 2.795-.375 1.342-1.06 2.508-.686 1.166-1.641 2.12-.955.956-2.121 1.641-1.166.686-2.508 1.061-1.342.375-2.795.375-1.29 0-2.52-.305-1.23-.304-2.337-.884-1.108-.58-2.063-1.418-.955-.838-1.693-1.893H.997q-.411 0-.704-.293T0 17.004V6.996q0-.41.293-.703T.996 6h3.89q.739-1.055 1.694-1.893.955-.837 2.063-1.418 1.107-.58 2.337-.884Q12.21 1.5 13.5 1.5zm.75 1.535v8.215h8.215q-.14-1.64-.826-3.076-.686-1.436-1.782-2.531-1.095-1.096-2.537-1.782-1.441-.685-3.07-.826zm-5.262 7.57q0-.68-.228-1.166-.229-.486-.627-.79-.399-.305-.938-.446-.539-.14-1.172-.14H2.848v7.863h1.84v-2.742H5.93q.574 0 1.119-.17t.978-.493q.434-.322.698-.802.263-.48.263-1.114zM13.5 21q1.172 0 2.262-.287t2.056-.82q.967-.534 1.776-1.278.808-.744 1.418-1.664.61-.92.984-1.986.375-1.067.469-2.227h-9.703V3.035q-1.735.14-3.27.908T6.797 6h4.207q.41 0 .703.293t.293.703v10.008q0 .41-.293.703t-.703.293H6.797q.644.715 1.412 1.271.768.557 1.623.944.855.387 1.781.586Q12.54 21 13.5 21zM5.812 9.598q.575 0 .915.228.34.229.34.838 0 .27-.124.44-.123.17-.31.275-.188.105-.422.146-.234.041-.445.041H4.687V9.598Z' };
const VSCODE: Logo = { hex: '007ACC', path: 'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z' };
const WINDOWS: Logo = { hex: '0078D4', path: 'M0 0h11.377v11.372H0zM12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zM12.623 12.623H24V24H12.623z' };
const SLACK: Logo = { hex: '4A154B', path: 'M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z' };
const AWS: Logo = { hex: '232F3E', path: 'M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z' };
const OPENAI: Logo = { hex: '412991', path: 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z' };

/* ---------- shapes used by more than one tile ---------- */

const CLOUD = 'M20.5 46a11.5 11.5 0 0 1-1.7-22.9A14.8 14.8 0 0 1 47 21.8 12.2 12.2 0 0 1 45.4 46z';
const SHIELD = 'M32 9l19 7v14.5C51 42 43.5 50.5 32 55 20.5 50.5 13 42 13 30.5V16z';

/* ---------- categories, keyed by slugified name (CATEGORIES in lib/schema.ts) ---------- */

const CATEGORY_TILES: Record<string, string> = {
	// robot head
	'ai': glyph('violet', ({ bg, ink, soft }) =>
		stroke(soft, 'M32 21v-7', 4.5) +
		dot(soft, 32, 12.5, 4) +
		box(soft, 7.5, 30, 6, 12, 3) +
		box(soft, 50.5, 30, 6, 12, 3) +
		box(ink, 15.5, 20, 33, 31, 10) +
		box(bg, 23, 30, 6, 10, 3) +
		box(bg, 35, 30, 6, 10, 3)),
	// two arrows chasing each other
	'backup-sync-transfer': glyph('blue', ({ ink, soft }) =>
		stroke(ink, 'M14 31a18 18 0 0 1 31.5-11.5L50 24M50 13v11H39') + stroke(soft, 'M50 33a18 18 0 0 1-31.5 11.5L14 40M14 51V40h11')),
	// rows going into a funnel
	'data-processing': glyph('teal', ({ ink, soft }) =>
		box(soft, 11, 11, 42, 7.5, 3.75) +
		fill(ink, 'M14 23.5h36a2 2 0 0 1 1.5 3.3L38.5 41v8.4a2 2 0 0 1-1.1 1.8l-7.5 3.7a2 2 0 0 1-2.9-1.8V41L12.5 26.8a2 2 0 0 1 1.5-3.3z')),
	// stacked disks
	'databases-sql': glyph('teal', ({ ink, soft }) =>
		`<ellipse cx="32" cy="18" rx="17" ry="7" fill="${soft}" />` +
		[24, 37.5].map((y) => fill(ink, `M15 ${y}c3.4 2.9 9.8 4.5 17 4.5s13.6-1.6 17-4.5v7.5c0 3.6-7.6 6.5-17 6.5s-17-2.9-17-6.5z`)).join('')),
	// </>
	'development-tools': glyph('violet', ({ ink, soft }) => stroke(soft, 'M36.5 15l-9 34') + stroke(ink, 'M20.5 20.5L10 32l10.5 11.5M43.5 20.5L54 32 43.5 43.5', 6)),
	// a cloud running three containers
	'devops-cloud': glyph('blue', ({ ink, soft }) =>
		`<g transform="translate(0 -6)">${fill(ink, CLOUD)}</g>` + [14.5, 27, 39.5].map((x) => box(soft, x, 44, 10, 10, 2.5)).join('')),
	// envelope with an unread badge
	'email-chat-feeds': glyph('rust', ({ bg, ink, soft }) =>
		box(ink, 9, 17, 44, 32, 5.5) + stroke(bg, 'M12 22.5l19 14 19-14', 4.5) + dot(bg, 51, 17.5, 10.5) + dot(soft, 51, 17.5, 7)),
	// folder
	'file-management': glyph('amber', ({ ink, soft }) =>
		fill(soft, 'M10 17.5a4.5 4.5 0 0 1 4.5-4.5h10.6a4.5 4.5 0 0 1 3.2 1.3l3.7 3.7h17.5a4.5 4.5 0 0 1 4.5 4.5V30H10z') + box(ink, 10, 24, 44, 27, 4.5)),
	// space invader
	'fun-eye-candy': glyph('magenta', ({ ink }) =>
		pixels(ink, ['..#.....#..', '...#...#...', '..#######..', '.##.###.##.', '###########', '#.#######.#', '#.#.....#.#', '...##.##...'], 10, 16, 4)),
	'git': logo(siGit, { size: 44 }),
	// request out, response back
	'http-api-clients': glyph('blue', ({ ink, soft }) => stroke(ink, 'M12 22.5h38M41.5 13l9.5 9.5-9.5 9.5') + stroke(soft, 'M52 41.5H14M22.5 32L13 41.5l9.5 9.5')),
	// timestamps and messages
	'logs': glyph('green', ({ ink, soft }) =>
		[[14, 29], [24.5, 19], [35, 29], [45.5, 12]].map(([y, width]) => box(soft, 10, y, 9, 6, 3) + box(ink, 24, y, width, 6, 3)).join('')),
	// beamed notes
	'music-audio': glyph('magenta', ({ ink, soft }) =>
		stroke(ink, 'M24.5 45V18.5l24-5.5v27') +
		fill(ink, 'M24.5 16.5l24-5.5v9l-24 5.5z') +
		`<ellipse cx="18.5" cy="46" rx="8.5" ry="7" fill="${soft}" /><ellipse cx="42.5" cy="41" rx="8.5" ry="7" fill="${soft}" />`),
	// hosts on a network
	'networking': glyph('blue', ({ ink, soft }) =>
		stroke(soft, 'M32 24v17M17 41v-5a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v5', 4.5) + box(ink, 23, 10, 18, 15, 4) + box(ink, 8.5, 39, 18, 15, 4) + box(ink, 37.5, 39, 18, 15, 4)),
	// page with a folded corner
	'notes-documents': glyph('amber', ({ bg, ink, soft }) =>
		fill(ink, 'M19.5 10H36l13 13v26.5a4.5 4.5 0 0 1-4.5 4.5h-25a4.5 4.5 0 0 1-4.5-4.5v-35a4.5 4.5 0 0 1 4.5-4.5z') +
		fill(soft, 'M36 10l13 13h-9a4 4 0 0 1-4-4z') +
		stroke(bg, 'M23.5 33h17M23.5 43h10', 4.5)),
	// a finished task on top of the next one
	'productivity': glyph('rust', ({ bg, ink, soft }) =>
		box(soft, 21, 10, 33, 33, 8) + box(bg, 7, 17, 40, 40, 11) + box(ink, 10, 20, 34, 34, 8) + stroke(bg, 'M19 37.5l5.5 5.5L35 31.5', 5.5)),
	// magnifier
	'search': glyph('amber', ({ ink, soft }) =>
		stroke(ink, 'M39.5 39.5L51 51', 7.5) + `<circle cx="28" cy="28" r="15" fill="none" stroke="${ink}" stroke-width="6" />` + stroke(soft, 'M20.5 28a7.5 7.5 0 0 1 7.5-7.5', 4.5)),
	// shield with a check
	'security': glyph('crimson', ({ bg, ink, soft }) =>
		fill(ink, SHIELD) + fill(soft, 'M32 9l19 7v14.5C51 42 43.5 50.5 32 55z') + stroke(bg, 'M23 32l6.5 6.5L41.5 26', 5.5)),
	// prompt and cursor
	'shell-terminal': glyph('pine', ({ ink, soft }) => stroke(ink, 'M14 18.5L28.5 32 14 45.5', 7) + stroke(soft, 'M34.5 46H50', 7)),
	// key
	'ssh-remote-access': glyph('pine', ({ ink, soft }) =>
		`<g transform="rotate(-45 32 32)">${stroke(ink, 'M31 32h24M54 32v9M44 32v7.5', 6)}<circle cx="19.5" cy="32" r="10.5" fill="none" stroke="${soft}" stroke-width="6.5" /></g>`),
	// load gauge
	'system-monitoring': glyph('green', ({ ink, soft }) =>
		stroke(soft, 'M14.5 46a20.5 20.5 0 1 1 35 0', 6) + stroke(ink, 'M32 36l9-10.5', 5.5) + dot(ink, 32, 36, 6)),
	// I-beam between two words
	'text-editors': glyph('amber', ({ ink, soft }) =>
		stroke(soft, 'M10.5 32h9.5M44 32h9.5', 6.5) + stroke(ink, 'M25 11.5c4 0 7 1.8 7 5.5v30c0 3.7-3 5.5-7 5.5M39 11.5c-4 0-7 1.8-7 5.5M39 52.5c-4 0-7-1.8-7-5.5', 5)),
	// toolbox
	'utilities-other': glyph('slate', ({ bg, ink, soft }) =>
		stroke(soft, 'M23 23v-5a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v5', 5) + box(ink, 9, 21, 46, 31, 5.5) + stroke(bg, 'M9 35.5h46', 4) + box(bg, 24, 28, 16, 15, 4) + box(soft, 27.5, 31.5, 9, 8, 2)),
	// player
	'video-images': glyph('magenta', ({ bg, ink }) =>
		box(ink, 9, 14, 46, 36, 7.5) + fill(bg, 'M26 23.6v16.8a1.8 1.8 0 0 0 2.8 1.5l13-8.4a1.8 1.8 0 0 0 0-3l-13-8.4a1.8 1.8 0 0 0-2.8 1.5z')),
};

/* ---------- collections, keyed by guide slug (COLLECTIONS in lib/guides.ts) ---------- */

const COLLECTION_TILES: Record<string, string> = {
	'modern-unix': type('$_'),
	'tui-git-clients': logo(siGit, { size: 44 }),
	// a sparkle inside angle brackets
	'ai-coding-agents': glyph('violet', ({ ink, soft }) => stroke(soft, 'M18 21L8.5 32 18 43M46 21l9.5 11L46 43', 5) + sparkle(ink, 32, 32, 14.5)),
	// agents in orbit around one task
	'ai-agent-tooling': glyph('violet', ({ bg, ink, soft }) =>
		`<circle cx="32" cy="33.5" r="19.5" fill="none" stroke="${soft}" stroke-width="4.5" />` +
		[[32, 14], [15.1, 43.2], [48.9, 43.2]].map(([x, y]) => dot(bg, x, y, 9.5) + dot(ink, x, y, 6.5)).join('') +
		sparkle(ink, 32, 33.5, 11.5)),
	'kubernetes-tuis': logo(siKubernetes, { size: 42 }),
	'aws-cloud-tools': logo(AWS, { size: 42 }),
	// headphones
	'terminal-music-players': glyph('magenta', ({ ink, soft }) => stroke(soft, 'M14 38v-4a18 18 0 0 1 36 0v4') + box(ink, 9, 34, 13, 19, 5.5) + box(ink, 42, 34, 13, 19, 5.5)),
	// {:}
	'json-tools': glyph('teal', ({ ink, soft }) =>
		stroke(ink, 'M23.5 12.5h-2a6 6 0 0 0-6 6v7c0 4-1.5 6.5-5 6.5 3.5 0 5 2.5 5 6.5v7a6 6 0 0 0 6 6h2M40.5 12.5h2a6 6 0 0 1 6 6v7c0 4 1.5 6.5 5 6.5-3.5 0-5 2.5-5 6.5v7a6 6 0 0 1-6 6h-2') + dot(soft, 32, 25.5, 4) + dot(soft, 32, 38.5, 4)),
	// a sheet with one cell selected
	'csv-spreadsheet-tools': glyph('teal', ({ bg, ink, soft }) =>
		box(ink, 9.5, 12, 45, 40, 5.5) + stroke(bg, 'M9.5 25.5h45M9.5 38.5h45M24.5 12v40M39.5 12v40', 3.5) + box(soft, 26.25, 27.25, 11.5, 9.5, 0)),
	// traffic spike
	'network-monitoring': glyph('blue', ({ ink }) => stroke(ink, 'M9 34h8.5l6.5-18 11.5 32 7-20 3.5 6H55')),
	// a padlock with a prompt on it
	'ssh-tools': glyph('pine', ({ bg, ink, soft }) =>
		stroke(soft, 'M21.5 28v-5.5a10.5 10.5 0 0 1 21 0V28') + box(ink, 11, 26, 42, 28, 6.5) + stroke(bg, 'M19.5 33.5L26.5 40l-7 6.5M32.5 46.5h11', 4.5)),
	'markdown-tools': logo(siMarkdown, { bg: HUES.amber.bg.slice(1), size: 44 }),
	// digital rain
	'terminal-eye-candy': glyph('pine', ({ ink, soft }) =>
		[[4, 1], [2, 0], [6, 2], [3, 1], [5, 0], [1, 0]]
			.map(([head, top], col) =>
				Array.from({ length: head - top }, (_, i) => `<g opacity="${(0.3 + (0.6 * (i + 1)) / (head - top)).toFixed(2)}">${box(soft, 8.5 + col * 8, 5 + (top + i) * 8, 6.5, 6.5, 1.5)}</g>`).join('') +
				box(ink, 8.5 + col * 8, 5 + head * 8, 6.5, 6.5, 1.5))
			.join('')),
	'linux-desktop-tuis': logo(siLinux, { size: 44 }),
	// a house with a server rack in it
	'self-hosting-homelab': glyph('blue', ({ bg, ink, soft }) =>
		fill(ink, 'M29.7 10.3a3.5 3.5 0 0 1 4.6 0L54.5 28a2.9 2.9 0 0 1-1.9 5H50v16a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 14 49V33h-2.6a2.9 2.9 0 0 1-1.9-5z') +
		box(bg, 21, 28, 22, 8.5, 2.5) + box(bg, 21, 40, 22, 8.5, 2.5) + dot(soft, 26, 32.25, 2.2) + dot(soft, 26, 44.25, 2.2)),
	// calendar with a checked day
	'personal-organizers': glyph('rust', ({ bg, ink, soft }) =>
		box(ink, 10, 15, 44, 38, 6.5) + stroke(bg, 'M10 27h44', 4) + stroke(bg, 'M21.5 11v8M42.5 11v8', 10) + stroke(soft, 'M21.5 11v8M42.5 11v8', 5) + stroke(bg, 'M24.5 39.5l5.5 5.5 10-10.5', 5)),
	// both logos, on GitHub's black
	'github-gitlab-cli': tile('#181717', mark('#fff', siGithub, 7.5, 7.5, 28) + mark(`#${siGitlab.hex}`, siGitlab, 30, 30, 27)),
	'terminal-text-editors': type(':wq'),
	// two panels
	'terminal-file-managers': glyph('amber', ({ bg, ink, soft }) =>
		box(ink, 8.5, 12, 22, 40, 5) + box(soft, 33.5, 12, 22, 40, 5) + box(bg, 12.5, 26.5, 14, 9, 2.5) + stroke(bg, 'M15 20h9M15 43.5h9M40 20h9M40 31h9M40 43.5h5', 4)),
	// a magnifier over < >
	'code-analysis': glyph('violet', ({ ink, soft }) =>
		stroke(ink, 'M43 43l9.5 9.5', 7.5) + `<circle cx="29" cy="29" r="18.5" fill="none" stroke="${ink}" stroke-width="5.5" />` + stroke(soft, 'M25 22.5L18.5 29l6.5 6.5M33 22.5l6.5 6.5-6.5 6.5', 4.5)),
	'windows-cli-tools': logo(WINDOWS, { size: 34 }),
	// gamepad
	'terminal-games': glyph('magenta', ({ bg, ink }) =>
		fill(ink, 'M21 18h22a11.5 11.5 0 0 1 11.2 8.8l2.6 11.7a7 7 0 0 1-12.3 5.9L40 39H24l-4.5 5.4a7 7 0 0 1-12.3-5.9l2.6-11.7A11.5 11.5 0 0 1 21 18z') +
		stroke(bg, 'M21.5 23.5v10M16.5 28.5h10', 4.5) + dot(bg, 40, 31.5, 3) + dot(bg, 46, 25.5, 3)),
	// shield with a keyhole
	'security-tools': glyph('crimson', ({ bg, ink }) => fill(ink, SHIELD) + dot(bg, 32, 27, 6.5) + fill(bg, 'M29 30h6l2.5 12.5h-11z')),
	// a prompt with a lightning bolt
	'shell-power-ups': glyph('pine', ({ ink, soft }) => stroke(ink, 'M12 19.5L25 32 12 44.5', 6.5) + fill(soft, 'M44.5 10.5L30 34.5h9.5L36 53.5l16-25h-10z')),
	// viewfinder with a record light
	'terminal-recording': glyph('crimson', ({ ink, soft }) =>
		stroke(soft, 'M11 22v-5a6 6 0 0 1 6-6h5M42 11h5a6 6 0 0 1 6 6v5M53 42v5a6 6 0 0 1-6 6h-5M22 53h-5a6 6 0 0 1-6-6v-5', 5) + dot(ink, 32, 32, 11)),
	// a chat bubble with a sparkle
	'local-llms': glyph('violet', ({ bg, ink }) =>
		fill(ink, 'M15.5 11h33a6.5 6.5 0 0 1 6.5 6.5v21a6.5 6.5 0 0 1-6.5 6.5H34l-9.3 8.6a1.6 1.6 0 0 1-2.7-1.2V45h-6.5A6.5 6.5 0 0 1 9 38.5v-21a6.5 6.5 0 0 1 6.5-6.5z') + sparkle(bg, 32, 28, 13)),
	// upload to a cloud
	'backup-sync': glyph('blue', ({ bg, ink }) => fill(ink, CLOUD) + stroke(bg, 'M32 41V28.5M25.5 34l6.5-6.5 6.5 6.5', 5)),
	// stacked layers
	'dev-environment': glyph('violet', ({ ink, soft }) =>
		stroke(soft, 'M11 41.5L32 52l21-10.5M11 32l21 10.5L53 32', 4.5) + `<path d="M32 12l20 10-20 10-20-10z" fill="${ink}" stroke="${ink}" stroke-width="4" stroke-linejoin="round" />`),
	// .*
	'text-wrangling': glyph('amber', ({ ink, soft }) => box(soft, 11, 39, 12, 12, 3) + stroke(ink, 'M40 16v26M28.7 22.5l22.6 13M51.3 22.5l-22.6 13', 6.5)),
	// globe
	'dns-network-diagnostics': glyph('blue', ({ ink, soft }) =>
		`<ellipse cx="32" cy="32" rx="9.5" ry="20" fill="none" stroke="${soft}" stroke-width="4.5" />` + stroke(soft, 'M13 32h38', 4.5) + `<circle cx="32" cy="32" r="20" fill="none" stroke="${ink}" stroke-width="5.5" />`),
	// panels
	'terminal-dashboards': glyph('green', ({ ink, soft }) => box(ink, 10, 10, 20, 25, 4.5) + box(soft, 34, 10, 20, 15, 4.5) + box(soft, 10, 39, 20, 15, 4.5) + box(ink, 34, 29, 20, 25, 4.5)),
	// open book
	'reading-writing': glyph('amber', ({ ink, soft }) =>
		fill(ink, 'M30 19.5C25.5 15.5 19 13.5 11 13.5a2.5 2.5 0 0 0-2.5 2.5v28a2.5 2.5 0 0 0 2.5 2.5c8 0 14.5 1.5 19 5.5z') +
		fill(soft, 'M34 19.5c4.5-4 11-6 19-6a2.5 2.5 0 0 1 2.5 2.5v28a2.5 2.5 0 0 1-2.5 2.5c-8 0-14.5 1.5-19 5.5z')),
	// a bee, after the eBPF mascot
	'ebpf-tools': glyph('amber', ({ bg, ink, soft }) =>
		`<ellipse cx="17" cy="28" rx="10.5" ry="7" transform="rotate(25 17 28)" fill="${soft}" /><ellipse cx="47" cy="28" rx="10.5" ry="7" transform="rotate(-25 47 28)" fill="${soft}" />` +
		`<ellipse cx="32" cy="38" rx="14" ry="19" fill="${bg}" /><ellipse cx="32" cy="38.5" rx="11" ry="16" fill="${ink}" />` +
		stroke(bg, 'M20 35.5h24M20 44h24', 4) + dot(ink, 32, 19, 7) + stroke(ink, 'M28.5 13l-3-4M35.5 13l3-4', 3.5)),
	// a sparkling heart
	'charm-tools': glyph('magenta', ({ bg, ink }) =>
		fill(ink, 'M32 53.5c-1 0-2-.4-2.8-1.1C18 42.8 10 35.5 10 25.5A12.5 12.5 0 0 1 32 18a12.5 12.5 0 0 1 22 7.5c0 10-8 17.3-19.2 26.9-.8.7-1.8 1.1-2.8 1.1z') + sparkle(bg, 32, 32, 11.5)),
	'beginner-friendly': type(':)'),
	// a branch leaving main
	'git-workflow': glyph('rust', ({ ink, soft }) =>
		stroke(soft, 'M20 39c0-10 24-4 24-18', 5) + dot(soft, 44, 18, 7) + stroke(ink, 'M20 15v34', 5) + dot(ink, 20, 15, 7) + dot(ink, 20, 49, 7)),
	// clapperboard
	'streaming-downloading': glyph('magenta', ({ bg, ink, soft }) =>
		box(ink, 9.5, 28.5, 45, 24.5, 5) + `<g transform="rotate(-9 10 25)">${box(soft, 9.5, 14, 45, 11, 3.5)}${stroke(bg, 'M26 12l-6 15M42 12l-6 15', 3.5)}</g>` +
		fill(bg, 'M27.5 34.8v11.4a1.5 1.5 0 0 0 2.3 1.3l9-5.7a1.5 1.5 0 0 0 0-2.6l-9-5.7a1.5 1.5 0 0 0-2.3 1.3z')),
	// microchip
	'hardware-embedded': glyph('slate', ({ bg, ink, soft }) =>
		stroke(soft, 'M25 10v44M39 10v44M10 25h44M10 39h44', 5) + box(ink, 16, 16, 32, 32, 6) + box(bg, 25.5, 25.5, 13, 13, 3)),
	'macos-tools': logo(siApple, { bg: '1d1d1f' }),
	// a stopwatch with a lightning bolt
	'http-debugging-load-testing': glyph('blue', ({ bg, ink, soft }) =>
		stroke(soft, 'M26 10.5h12M32 11v7', 5) + dot(ink, 32, 35.5, 18.5) + fill(bg, 'M35 22.5L22.5 38H30l-1.5 11L41.5 33H34z')),
	'reverse-engineering': type(['01', '10'], 'crimson'),
	// candlesticks
	'money-markets': glyph('teal', ({ ink, soft }) =>
		stroke(soft, 'M16 25v28', 3.5) + box(soft, 11, 31, 10, 16, 3) + stroke(ink, 'M32 17v29M48 10v28', 3.5) + box(ink, 27, 23, 10, 17, 3) + box(ink, 43, 15, 10, 17, 3)),
	// an arrow into a tray
	'install-update-software': glyph('slate', ({ ink, soft }) => stroke(soft, 'M12 41v5.5a6 6 0 0 0 6 6h28a6 6 0 0 0 6-6V41') + stroke(ink, 'M32 11.5v26M21.5 28L32 38.5 42.5 28', 6)),
};

/* ---------- alternatives, keyed by slug (ALTERNATIVES in lib/guides.ts) ---------- */

const ALTERNATIVE_TILES: Record<string, string> = {
	'ls': type('-la'),
	// ├── and └──
	'tree': glyph('pine', ({ ink, soft }) => stroke(soft, 'M16 26v24h10M16 36h10', 4.5) + stroke(ink, 'M14 15h26M36 36h15M36 50h10', 6.5)),
	// g/re/p
	'grep': type('/re/'),
	// an htop meter
	'top': glyph('pine', ({ ink, soft }) =>
		stroke(soft, 'M17 17h-6v30h6M47 17h6v30h-6', 4.5) + stroke(ink, 'M21.5 25v14M29 25v14', 4.5) + stroke(EMBER, 'M36.5 25v14', 4.5)),
	// df's Use% column
	'du': type('98%'),
	'cd': type('../'),
	// an added and a removed line
	'diff': glyph('pine', ({ soft }) => stroke(soft, 'M32 11v20M22 21h20', 6.5) + stroke(EMBER, 'M22 46.5h20', 6.5)),
	'ctrl-r': type('^R'),
	'ping': type(['12', 'ms']),
	'nano': type('^X'),
	'vim': logo(siVim, { size: 42 }),
	'tmux': logo(siTmux, { size: 34 }),
	'postman': logo(siPostman, { size: 42 }),
	'docker-desktop': logo(siDocker, { size: 42 }),
	'excel': logo(EXCEL),
	'spotify': logo(siSpotify, { size: 42 }),
	'obsidian': logo(siObsidian),
	// the color blocks it prints last
	'neofetch': glyph('pine', () =>
		['#0a110f', '#e5484d', '#3fb96b', '#e0a83a', '#4c8dff', '#c56bd6', '#25b0a5', '#f0f6f2']
			.map((color, i) => box(color, 9 + (i % 4) * 11.85, 20.5 + Math.floor(i / 4) * 11.85, 10.45, 10.45, 2)).join('')),
	'wireshark': logo(siWireshark),
	'vscode': logo(VSCODE),
	'thunderbird': logo(siThunderbird, { size: 42 }),
	'tail': type('-f'),
	'curl': logo(siCurl, { size: 42 }),
	// ^.^
	'cat': glyph('pine', ({ ink, soft }) => stroke(ink, 'M11.5 32l8-10 8 10M36.5 32l8-10 8 10', 6) + dot(soft, 32, 42, 4)),
	'hexdump': type('0x'),
	// a pattern rule
	'make': type('%.o'),
	// all ports
	'nmap': type('-p-'),
	// the manual section in LS(1)
	'man': type('(1)'),
	'dbeaver': logo(siDbeaver, { size: 42 }),
	'lens': logo(siLens, { size: 36 }),
	'jq': type('.[]'),
	'find': type('*.*'),
	'sed': type('s//g'),
	// a DNS record type
	'dig': type('MX'),
	'netstat': type(':80'),
	// upload and download
	'iftop': glyph('pine', ({ ink, soft }) => stroke(ink, 'M21 50V15M11 25l10-10 10 10', 6) + stroke(soft, 'M43 14v35M33 39l10 10 10-10', 6)),
	'nvidia-smi': logo(siNvidia, { size: 42 }),
	'cleanmymac': logo(siMacpaw),
	'github-desktop': logo(siGithub),
	'slack': logo(SLACK, { size: 34 }),
	'word': logo(WORD),
	'powerpoint': logo(POWERPOINT),
	'wetransfer': logo(siWetransfer, { size: 42 }),
	// the selected row in a picker
	'fzf': glyph('pine', ({ ink, soft }) => stroke(soft, 'M29 17h15M29 47h19', 6) + stroke(EMBER, 'M12 24l8.5 8-8.5 8', 5.5) + stroke(ink, 'M30 32h22', 7)),
	'chatgpt': logo(OPENAI),
	'google-calendar': logo(siGooglecalendar),
	// the copy key
	'total-commander': type('F5'),
};

const TILES: Record<TileKind, Record<string, string>> = {
	category: CATEGORY_TILES,
	collection: COLLECTION_TILES,
	alternative: ALTERNATIVE_TILES,
};

// Inner SVG for a 64x64 viewBox. A slug without its own tile still gets one: a
// new alternative shows its command, anything else the shell prompt.
export function tileIcon(kind: TileKind, slug: string): string {
	return TILES[kind][slug] ?? (kind === 'alternative' ? type(slug.slice(0, 4)) : CATEGORY_TILES['shell-terminal']);
}
