import type { CollectionEntry } from 'astro:content';
import sharp from 'sharp';
import { readLogoBytes } from './og-image';
import { sortByTrending } from './tools';

type Tool = CollectionEntry<'tools'>;

// The home page hero's logo wall: the top trending tools that have a logo.
const WALL_SIZE = 25;
export const getWallTools = (tools: Tool[]): Tool[] =>
	sortByTrending(tools.filter((tool) => tool.data.logo)).slice(0, WALL_SIZE);

// Small copies served from this site as /logos/<id>.webp (pages/logos), so the
// wall doesn't wait on a dozen other hosts. Null when a logo can't be fetched
// or decoded; the wall then links the original. Memoized: every home listing
// page and the image route ask for the same ones.
const SIZE = 112; // shown at 56px
const thumbs = new Map<string, Promise<Buffer | null>>();

export function getWallThumb(tool: Tool): Promise<Buffer | null> {
	let thumb = thumbs.get(tool.id);
	if (!thumb) {
		thumb = readLogoBytes(tool.data.logo!)
			.then((bytes) =>
				sharp(bytes, { density: 300 })
					.resize({ width: SIZE, height: SIZE, fit: 'inside' })
					.webp({ quality: 85 })
					.toBuffer(),
			)
			.catch((err) => {
				console.warn(`[logo-wall] "${tool.id}" uses its original logo: ${err instanceof Error ? err.message : err}`);
				return null;
			});
		thumbs.set(tool.id, thumb);
	}
	return thumb;
}
