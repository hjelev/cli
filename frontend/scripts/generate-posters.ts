import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { getMediaKind } from '../src/lib/media.ts';
import type { MediaPoster } from '../src/lib/media-posters.ts';
import { loadAllTools } from './lib/load-tool.ts';

// Many listings hotlink a demo GIF of several MB (up to ~35 MB). For every
// remote `media` image over MIN_BYTES this saves a small still to
// public/posters/<slug>.webp and records it in src/data/media-posters.json;
// the tool page shows the still and only loads the original on click.
//
//   npx tsx scripts/generate-posters.ts             # new or changed media only
//   npx tsx scripts/generate-posters.ts jnv bat     # only these slugs
//   npx tsx scripts/generate-posters.ts --force     # redo existing posters too
//
// An entry applies only while the listing's `media` URL is the one it was made
// from, so after an edit the page falls back to the original until the next run.

const MIN_BYTES = 1_000_000;
const MAX_BYTES = 80_000_000;
const MAX_WIDTH = 1000;
const CONCURRENCY = 8;
const TIMEOUT_MS = 45_000;
// Demos often open on an empty prompt, so sample later frames and keep the busiest.
const FRAME_POSITIONS = [0.3, 0.5, 0.7, 0.9];

const root = path.resolve(import.meta.dirname, '..');
const postersDir = path.join(root, 'public/posters');
const manifestPath = path.join(root, 'src/data/media-posters.json');

const args = process.argv.slice(2);
const force = args.includes('--force');
const only = new Set(args.filter((arg) => !arg.startsWith('--')));

const manifest: Record<string, MediaPoster> = fs.existsSync(manifestPath)
	? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
	: {};

async function get(url: string, method: 'HEAD' | 'GET'): Promise<Response> {
	const res = await fetch(url, { method, signal: AbortSignal.timeout(TIMEOUT_MS) });
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return res;
}

// The file's bytes, or null when it is small enough to load directly.
async function downloadIfHeavy(url: string): Promise<Buffer | null> {
	// Not every host answers HEAD or sends a length; then the GET decides.
	const head = await get(url, 'HEAD').catch(() => null);
	const length = Number(head?.headers.get('content-length') ?? 0);
	if (length > 0 && length < MIN_BYTES) return null;
	if (length > MAX_BYTES) throw new Error(`too large (${length} bytes)`);
	const body = Buffer.from(await (await get(url, 'GET')).arrayBuffer());
	return body.length < MIN_BYTES ? null : body;
}

async function pickFrame(input: Buffer, pages: number): Promise<number> {
	let best = { page: 0, entropy: -1 };
	for (const position of FRAME_POSITIONS) {
		const page = Math.floor((pages - 1) * position);
		const { entropy } = await sharp(input, { page }).stats();
		if (entropy > best.entropy) best = { page, entropy };
	}
	return best.page;
}

async function makePoster(id: string, media: string): Promise<'made' | 'light'> {
	const input = await downloadIfHeavy(media);
	if (!input) return 'light';
	const { pages = 1 } = await sharp(input).metadata();
	const page = pages > 1 ? await pickFrame(input, pages) : 0;
	const { data, info } = await sharp(input, { page })
		.resize({ width: MAX_WIDTH, withoutEnlargement: true })
		.webp({ quality: 72 })
		.toBuffer({ resolveWithObject: true });
	fs.writeFileSync(path.join(postersDir, `${id}.webp`), data);
	manifest[id] = { media, width: info.width, height: info.height, bytes: input.length, animated: pages > 1 };
	return 'made';
}

fs.mkdirSync(postersDir, { recursive: true });

const tools = loadAllTools();
const remoteImages = new Map(
	tools.flatMap(({ id, tool }) =>
		tool.media && /^https?:/.test(tool.media) && !tool.media.startsWith('https://cli.masoko.net/') && getMediaKind(tool.media) === 'image'
			? [[id, tool.media] as const]
			: [],
	),
);

// Drop posters whose listing is gone or now points at different media.
for (const [id, entry] of Object.entries(manifest)) {
	if (remoteImages.get(id) !== entry.media) delete manifest[id];
}

const queue = [...remoteImages].filter(([id]) => (only.size === 0 || only.has(id)) && (force || !manifest[id]));
const counts = { made: 0, light: 0 };
const failed: string[] = [];

await Promise.all(
	Array.from({ length: CONCURRENCY }, async () => {
		for (let job = queue.shift(); job; job = queue.shift()) {
			const [id, media] = job;
			try {
				counts[await makePoster(id, media)]++;
			} catch (err) {
				failed.push(`${id}: ${err instanceof Error ? err.message : err} (${media})`);
			}
		}
	}),
);

for (const file of fs.readdirSync(postersDir)) {
	if (file.endsWith('.webp') && !manifest[file.slice(0, -'.webp'.length)]) fs.rmSync(path.join(postersDir, file));
}
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(manifestPath, `${JSON.stringify(sorted, null, '\t')}\n`);

console.log(`${counts.made} poster(s) made, ${counts.light} under ${MIN_BYTES / 1e6} MB, ${Object.keys(sorted).length} in total.`);
if (failed.length > 0) console.log(`${failed.length} could not be processed (they keep loading directly):\n  ${failed.join('\n  ')}`);
