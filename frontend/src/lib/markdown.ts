import { Marked } from 'marked';

// Listing descriptions come from public submissions, and signed-in visitors
// hold a GitHub token in sessionStorage, so the rendered Markdown must never
// carry live HTML or script URLs. Raw HTML is escaped to visible text, and
// links/images are only kept for http(s), mailto and relative targets.

const SAFE_URL_RE = /^(https?:|mailto:|[/#.]|[^:]*$)/i;

function escapeHtml(text: string): string {
	return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Browsers ignore control characters and whitespace inside a URL scheme
// ("java\tscript:"), so strip them before checking.
export function isSafeUrl(href: string): boolean {
	return SAFE_URL_RE.test(href.replace(/[\u0000- ]/g, ''));
}

const markdown = new Marked({
	renderer: {
		html({ text }) {
			return escapeHtml(text);
		},
		link(token) {
			const label = this.parser.parseInline(token.tokens);
			if (!isSafeUrl(token.href)) return label;
			const title = token.title ? ` title="${escapeHtml(token.title)}"` : '';
			return `<a href="${escapeHtml(token.href)}"${title}>${label}</a>`;
		},
		image(token) {
			if (!isSafeUrl(token.href)) return escapeHtml(token.text);
			const title = token.title ? ` title="${escapeHtml(token.title)}"` : '';
			return `<img src="${escapeHtml(token.href)}" alt="${escapeHtml(token.text)}"${title}>`;
		},
	},
});

export function renderMarkdown(source: string): string {
	return markdown.parse(source, { async: false });
}
