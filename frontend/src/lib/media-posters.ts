import posters from '../data/media-posters.json';

// Stills for heavy remote demos, made by scripts/generate-posters.ts.
export interface MediaPoster {
	media: string; // the URL the still was made from
	width: number;
	height: number;
	bytes: number; // size of the original file
	animated: boolean;
}

// Undefined when the demo is light enough to load directly, or when the
// listing's media changed since its still was made.
export function getMediaPoster(id: string, media: string): (MediaPoster & { src: string }) | undefined {
	const poster = (posters as Record<string, MediaPoster>)[id];
	return poster?.media === media ? { ...poster, src: `/posters/${id}.webp` } : undefined;
}
