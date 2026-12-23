import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { getWallThumb, getWallTools } from '../../lib/logo-wall';

// Thumbnails for the home page's logo wall, at /logos/<id>.webp.
export const getStaticPaths = (async () => {
	const wall = getWallTools(await getCollection('tools'));
	const thumbs = await Promise.all(wall.map(async (tool) => ({ id: tool.id, thumb: await getWallThumb(tool) })));
	return thumbs.flatMap(({ id, thumb }) => (thumb ? [{ params: { file: `${id}.webp` }, props: { thumb } }] : []));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ thumb: Buffer }> = ({ props }) =>
	new Response(new Uint8Array(props.thumb), { headers: { 'Content-Type': 'image/webp' } });
