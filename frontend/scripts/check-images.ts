// Checks every listing's `logo` and `media` for links that would show as a
// broken image (or dead embed) on the site.
//
//   npx tsx scripts/check-images.ts                 # all listings
//   npx tsx scripts/check-images.ts ttt bat         # only these slugs
//   npx tsx scripts/check-images.ts --live          # also fetch uploads from the live site
//   npx tsx scripts/check-images.ts --json          # machine-readable output
//
// Exit code 1 when anything is broken.
//
// What counts as broken:
// - uploads (SITE_ORIGIN/uploads/...): file missing from public/uploads/
//   (with --live, also a non-OK response from the deployed site)
// - remote image/video: non-2xx after redirects, timeout, or a response whose
//   Content-Type isn't image/* or video/* — e.g. a github.com/.../blob/ page,
//   which returns HTML and renders as a broken <img>
// - asciinema: recording page not found
// - YouTube: video unavailable (oEmbed 4xx)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { SITE_ORIGIN } from '../src/lib/config.ts';
import { getMediaKind, getYouTubeId } from '../src/lib/media.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const toolsDir = path.join(root, 'src/content/tools');
const uploadsDir = path.join(root, 'public/uploads');
const UPLOAD_PREFIX = `${SITE_ORIGIN}/uploads/`;

const args = process.argv.slice(2);
const live = args.includes('--live');
const asJson = args.includes('--json');
const onlySlugs = new Set(args.filter((a) => !a.startsWith('--')).map((a) => a.replace(/\.md$/, '')));

const CONCURRENCY = 12;
const TIMEOUT_MS = 20_000;
const UA = 'Mozilla/5.0 (X11; Linux x86_64) terminal-index-image-check';

type Field = 'logo' | 'media';
interface Ref {
	slug: string;
	field: Field;
	url: string;
}
interface Result extends Ref {
	ok: boolean;
	reason?: string;
}

function collectRefs(): Ref[] {
	const refs: Ref[] = [];
	for (const file of fs.readdirSync(toolsDir).sort()) {
		if (!file.endsWith('.md')) continue;
		const slug = file.slice(0, -3);
		if (onlySlugs.size && !onlySlugs.has(slug)) continue;
		const { data } = matter(fs.readFileSync(path.join(toolsDir, file), 'utf8'));
		for (const field of ['logo', 'media'] as const) {
			const url = data[field];
			if (typeof url === 'string' && url.trim()) refs.push({ slug, field, url: url.trim() });
		}
	}
	return refs;
}

async function request(url: string, method: 'HEAD' | 'GET'): Promise<Response> {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
	try {
		const res = await fetch(url, {
			method,
			redirect: 'follow',
			signal: controller.signal,
			headers: { 'User-Agent': UA, Accept: 'image/*,video/*,*/*;q=0.8' },
		});
		// Only headers are needed; don't download the whole GIF/video.
		await res.body?.cancel().catch(() => {});
		return res;
	} finally {
		clearTimeout(timer);
	}
}

// HEAD first (cheap), fall back to GET when servers reject or misreport HEAD.
// One retry on network errors / 429 / 5xx to avoid flaky false positives.
async function fetchHeaders(url: string): Promise<Response> {
	let lastErr: unknown;
	for (let attempt = 0; attempt < 2; attempt++) {
		try {
			let res = await request(url, 'HEAD');
			// Some servers send Content-Length: 0 on HEAD only (screenshots.debian.net).
			if (!res.ok || !res.headers.get('content-type') || res.headers.get('content-length') === '0') {
				res = await request(url, 'GET');
			}
			if ((res.status === 429 || res.status >= 500) && attempt === 0) {
				await new Promise((r) => setTimeout(r, 2000));
				continue;
			}
			return res;
		} catch (err) {
			lastErr = err;
			await new Promise((r) => setTimeout(r, 1000));
		}
	}
	throw lastErr;
}

function errMessage(err: unknown): string {
	if (err instanceof Error) {
		if (err.name === 'AbortError') return `timeout after ${TIMEOUT_MS / 1000}s`;
		const cause = (err as { cause?: { code?: string; message?: string } }).cause;
		return cause?.code ?? cause?.message ?? err.message;
	}
	return String(err);
}

async function checkRef(ref: Ref): Promise<Result> {
	const { url } = ref;
	try {
		new URL(url);
	} catch {
		return { ...ref, ok: false, reason: 'not a valid URL' };
	}

	if (url.startsWith(UPLOAD_PREFIX)) {
		const rel = decodeURIComponent(url.slice(UPLOAD_PREFIX.length).split(/[?#]/)[0]);
		if (!fs.existsSync(path.join(uploadsDir, rel))) {
			return { ...ref, ok: false, reason: `upload missing: public/uploads/${rel}` };
		}
		if (!live) return { ...ref, ok: true };
	}

	const kind = ref.field === 'media' ? getMediaKind(url) : 'image';
	try {
		if (kind === 'youtube') {
			const id = getYouTubeId(url)!;
			const res = await fetchHeaders(
				`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`,
			);
			return res.ok ? { ...ref, ok: true } : { ...ref, ok: false, reason: `YouTube video unavailable (oEmbed ${res.status})` };
		}

		const res = await fetchHeaders(url);
		if (!res.ok) return { ...ref, ok: false, reason: `HTTP ${res.status}` };
		if (kind === 'asciinema') return { ...ref, ok: true };

		const type = (res.headers.get('content-type') ?? '').toLowerCase();
		const expected = kind === 'video' ? 'video/' : 'image/';
		// Some CDNs serve images as octet-stream; browsers still sniff and render them.
		if (!type.startsWith(expected) && !type.startsWith('application/octet-stream')) {
			const hint = type.includes('text/html') ? ' (an HTML page, not the file itself)' : '';
			return { ...ref, ok: false, reason: `Content-Type "${type || 'missing'}"${hint}` };
		}
		if (res.headers.get('content-length') === '0') return { ...ref, ok: false, reason: 'empty response' };
		return { ...ref, ok: true };
	} catch (err) {
		return { ...ref, ok: false, reason: errMessage(err) };
	}
}

async function runPool<T, R>(items: T[], worker: (item: T) => Promise<R>, onDone: () => void): Promise<R[]> {
	const results: R[] = new Array(items.length);
	let next = 0;
	await Promise.all(
		Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
			while (next < items.length) {
				const i = next++;
				results[i] = await worker(items[i]);
				onDone();
			}
		}),
	);
	return results;
}

const refs = collectRefs();
if (onlySlugs.size) {
	const found = new Set(refs.map((r) => r.slug));
	for (const s of onlySlugs) {
		if (!fs.existsSync(path.join(toolsDir, `${s}.md`))) console.error(`warning: no listing named "${s}"`);
		else if (!found.has(s)) console.error(`note: ${s} has no logo or media`);
	}
}

let done = 0;
const showProgress = !asJson && process.stderr.isTTY;
const results = await runPool(refs, checkRef, () => {
	done++;
	if (showProgress) process.stderr.write(`\rchecking images… ${done}/${refs.length}`);
});
if (showProgress) process.stderr.write('\r\x1b[K');

const broken = results.filter((r) => !r.ok);

if (asJson) {
	console.log(JSON.stringify({ checked: results.length, broken }, null, 2));
} else {
	const listings = new Set(refs.map((r) => r.slug)).size;
	console.log(`Checked ${results.length} images across ${listings} listings${live ? ' (uploads checked live)' : ''}.`);
	if (broken.length === 0) {
		console.log('✅ No broken images.');
	} else {
		console.log(`❌ ${broken.length} broken:\n`);
		for (const r of broken) {
			console.log(`  ${r.slug} · ${r.field}: ${r.reason}`);
			console.log(`    ${r.url}`);
			console.log(`    src/content/tools/${r.slug}.md\n`);
		}
	}
}

process.exit(broken.length ? 1 : 0);
