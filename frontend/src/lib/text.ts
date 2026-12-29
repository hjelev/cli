// A leading emoji ("📻 gtm(d) is…") knocks a description out of line with
// its neighbours in a list, so drop it (plus any variation selector/ZWJ tail).
const LEADING_EMOJI = /^(?:\p{Extended_Pictographic}[️‍]*)+\s*/u;

export const stripLeadingEmoji = (text: string) => text.replace(LEADING_EMOJI, '');

// Every emoji (and GitHub :shortcode: emoji), anywhere in the text — for
// titles and meta descriptions, where search engines show them as noise
// (or drop them and leave double spaces).
export const stripEmoji = (text: string) =>
	text
		.replace(/:[a-z0-9_+-]+:/g, '')
		.replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\u{FE0F}\u{200D}]/gu, '')
		.replace(/\s+/g, ' ')
		.trim();

// Shortens to at most `max` characters without cutting a word in half or
// leaving a dangling separator. No ellipsis: the result prefills a form field.
export function clipWords(text: string, max: number): string {
	if (text.length <= max) return text;
	const cut = text.slice(0, max + 1);
	const space = cut.lastIndexOf(' ');
	return (space > 0 ? cut.slice(0, space) : text.slice(0, max)).replace(/[\s,;:–—-]+$/, '');
}
