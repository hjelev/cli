// Tile illustrations for collections and categories, drawn on a 64x64 grid
// in the same flat, rounded style as the site logo. Neutral surfaces use
// theme variables so a tile follows light/dark mode, while the accents are
// fixed hues picked to read on both backgrounds. Rendered by TileIcon.astro.

import type { SimpleIcon } from 'simple-icons';
import {
	siCurl,
	siDbeaver,
	siDocker,
	siGithub,
	siGnubash,
	siGooglecalendar,
	siJson,
	siLens,
	siNvidia,
	siObsidian,
	siPostman,
	siSpotify,
	siThunderbird,
	siTmux,
	siVim,
	siWetransfer,
	siWhatsapp,
	siWireshark,
} from 'simple-icons';

const RUST = '#f74c00';
const AMBER = '#e0a83a';
const GREEN = '#3fb96b';
const TEAL = '#25b0a5';
const BLUE = '#4c8dff';
const PURPLE = '#a371f7';
const PINK = '#e9559b';

export const TILE_FRAME = `<rect x="1" y="1" width="62" height="62" rx="12" fill="var(--bg-deep)" stroke="var(--border)" stroke-width="2" />`;

// Shown for a slug without its own drawing, so a new collection or category
// still gets a tile.
export const FALLBACK_ICON = `<path d="M10 20a4 4 0 0 1 4-4h10l4 5h22a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="${AMBER}" />`;

// Keyed by guide slug (see lib/guides.ts).
export const COLLECTION_ICONS: Record<string, string> = {
	// terminal window: traffic lights, prompt and cursor
	'modern-unix': `
		<rect x="8" y="12" width="48" height="40" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<line x1="8" y1="25" x2="56" y2="25" stroke="var(--border)" stroke-width="2" />
		<circle cx="15" cy="18.5" r="2.4" fill="${RUST}" />
		<circle cx="22" cy="18.5" r="2.4" fill="${AMBER}" />
		<circle cx="29" cy="18.5" r="2.4" fill="${GREEN}" />
		<polyline points="15 32 21 37 15 42" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="25" y="39" width="16" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="44" y="35" width="6" height="10" rx="1.5" fill="${RUST}" />`,
	// commit graph: a feature branch leaving main and merging back
	'tui-git-clients': `
		<path d="M20 13 C36 13 44 20 44 32 C44 44 36 51 20 51" fill="none" stroke="${PURPLE}" stroke-width="4" stroke-linecap="round" />
		<line x1="20" y1="12" x2="20" y2="52" stroke="${BLUE}" stroke-width="4" stroke-linecap="round" />
		<circle cx="20" cy="32" r="4.5" fill="${BLUE}" stroke="var(--bg-deep)" stroke-width="2" />
		<circle cx="20" cy="51" r="5" fill="${GREEN}" stroke="var(--bg-deep)" stroke-width="2" />
		<circle cx="44" cy="32" r="6" fill="${PURPLE}" stroke="var(--bg-deep)" stroke-width="2" />
		<circle cx="20" cy="13" r="5.5" fill="${RUST}" stroke="var(--bg-deep)" stroke-width="2" />`,
	// a large and a small sparkle
	'ai-coding-agents': `
		<path d="M27 13 C28.6 26 31.5 30.5 46 34 C31.5 37.5 28.6 42 27 55 C25.4 42 22.5 37.5 8 34 C22.5 30.5 25.4 26 27 13Z" fill="${PURPLE}" />
		<path d="M46 8 C46.7 13 47.8 14.6 53.5 15.5 C47.8 16.4 46.7 18 46 23 C45.3 18 44.2 16.4 38.5 15.5 C44.2 14.6 45.3 13 46 8Z" fill="${AMBER}" />
		<circle cx="49" cy="46" r="3.5" fill="${TEAL}" />`,
	// blue heptagon with a ship's wheel
	'kubernetes-tuis': `
		<polygon points="32 12 47.6 19.5 51.5 36.5 40.7 50 23.3 50 12.5 36.5 16.4 19.5" fill="${BLUE}" stroke="${BLUE}" stroke-width="4" stroke-linejoin="round" />
		<circle cx="32" cy="32" r="8" fill="none" stroke="#fff" stroke-width="2.5" />
		<path d="M32 32V19M32 32L42.2 23.9M32 32L44.7 34.9M32 32L37.6 43.7M32 32L26.4 43.7M32 32L19.3 34.9M32 32L21.8 23.9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
		<circle cx="32" cy="32" r="3" fill="#fff" />`,
	// a cloud over a storage bucket and a server
	'aws-cloud-tools': `
		<path d="M19 34a9 9 0 0 1-1-17.9A14 14 0 0 1 45 15a9.5 9.5 0 0 1 1 19z" fill="${BLUE}" />
		<path d="M22 34v7M43 34v7" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<path d="M12 43h20l-3 13H15z" fill="${AMBER}" />
		<rect x="36" y="43" width="18" height="13" rx="3" fill="${GREEN}" />
		<circle cx="41" cy="49.5" r="2" fill="#fff" />
		<rect x="45" y="48" width="6" height="3" rx="1.5" fill="#fff" fill-opacity="0.85" />`,
	// a note over an equalizer
	'terminal-music-players': `
		<rect x="10" y="40" width="7" height="14" rx="2" fill="${GREEN}" />
		<rect x="19" y="30" width="7" height="24" rx="2" fill="${TEAL}" />
		<rect x="28" y="36" width="7" height="18" rx="2" fill="${BLUE}" />
		<rect x="37" y="26" width="7" height="28" rx="2" fill="${PURPLE}" />
		<rect x="46" y="44" width="7" height="10" rx="2" fill="${PINK}" />
		<line x1="18.5" y1="22" x2="18.5" y2="8" stroke="${PINK}" stroke-width="3" stroke-linecap="round" />
		<path d="M18.5 8 C24 9.5 26.5 12.5 26 17" fill="none" stroke="${PINK}" stroke-width="3" stroke-linecap="round" />
		<ellipse cx="14.5" cy="22.5" rx="5" ry="4" fill="${PINK}" />`,
	// traffic chart with a spike
	'network-monitoring': `
		<rect x="8" y="12" width="48" height="40" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<line x1="12" y1="25" x2="52" y2="25" stroke="var(--border)" stroke-width="1.5" />
		<line x1="12" y1="38" x2="52" y2="38" stroke="var(--border)" stroke-width="1.5" />
		<path d="M12 40 L19 40 L25 22 L31 44 L36 30 L41 36 L52 36 L52 48 L12 48Z" fill="${TEAL}" fill-opacity="0.3" />
		<polyline points="12 40 19 40 25 22 31 44 36 30 41 36 52 36" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		<circle cx="25" cy="22" r="3.5" fill="${RUST}" />`,
	// server rack and a key
	'ssh-tools': `
		<rect x="8" y="12" width="36" height="15" rx="3" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="8" y="31" width="36" height="15" rx="3" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<circle cx="15" cy="19.5" r="2.2" fill="${GREEN}" />
		<circle cx="15" cy="38.5" r="2.2" fill="${GREEN}" />
		<rect x="21" y="18" width="16" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="21" y="37" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<circle cx="40" cy="42" r="6.5" fill="var(--bg-deep)" stroke="${AMBER}" stroke-width="4" />
		<path d="M44.6 46.6L54 56M49.5 51.5L46.5 54.5M52.5 54.5L50 57" stroke="${AMBER}" stroke-width="4" stroke-linecap="round" />`,
	// a page with a heading and the Markdown mark
	'markdown-tools': `
		<path d="M17 8h21l10 10v36a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="var(--panel)" stroke="var(--border)" stroke-width="2" stroke-linejoin="round" />
		<path d="M38 8v10h10" fill="none" stroke="var(--border)" stroke-width="2" stroke-linejoin="round" />
		<rect x="20" y="14" width="13" height="4" rx="2" fill="${RUST}" />
		<rect x="20" y="23" width="22" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="20" y="29" width="17" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="10" y="37" width="30" height="17" rx="3" fill="${PURPLE}" />
		<polyline points="15 50 15 42 19 46 23 42 23 50" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M32 42v8M28.5 46.5L32 50l3.5-3.5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`,
	// a sun peeking out from behind a cloud, with sparkles
	'terminal-eye-candy': `
		<circle cx="24" cy="24" r="9" fill="${AMBER}" />
		<path d="M24 9v4M24 35v4M9 24h4M11.4 11.4l2.8 2.8M33.8 14.2l2.8-2.8M11.4 36.6l2.8-2.8" stroke="${AMBER}" stroke-width="3" stroke-linecap="round" />
		<path d="M22 50a8 8 0 0 1 1-15.9A11 11 0 0 1 44 33a8.5 8.5 0 0 1 2 17z" fill="var(--panel)" stroke="var(--border)" stroke-width="2" stroke-linejoin="round" />
		<path d="M50 8 C50.6 12 51.6 13.2 55.5 14 C51.6 14.8 50.6 16 50 20 C49.4 16 48.4 14.8 44.5 14 C48.4 13.2 49.4 12 50 8Z" fill="${PINK}" />
		<circle cx="54" cy="27" r="2.5" fill="${PURPLE}" />`,
	// a penguin
	'linux-desktop-tuis': `
		<ellipse cx="32" cy="36" rx="15" ry="18" fill="#24292f" stroke="var(--fg-dim)" stroke-width="3" />
		<circle cx="32" cy="20" r="11" fill="#24292f" stroke="var(--fg-dim)" stroke-width="3" />
		<ellipse cx="32" cy="36" rx="15" ry="18" fill="#24292f" />
		<circle cx="32" cy="20" r="11" fill="#24292f" />
		<ellipse cx="32" cy="40" rx="10" ry="13" fill="#fff" />
		<circle cx="28" cy="18" r="2.6" fill="#fff" />
		<circle cx="36" cy="18" r="2.6" fill="#fff" />
		<circle cx="28.5" cy="18.5" r="1.2" fill="#24292f" />
		<circle cx="35.5" cy="18.5" r="1.2" fill="#24292f" />
		<path d="M27.5 23.5h9L32 28z" fill="${AMBER}" stroke="${AMBER}" stroke-width="1.5" stroke-linejoin="round" />
		<ellipse cx="24" cy="54" rx="6" ry="3" fill="${AMBER}" />
		<ellipse cx="40" cy="54" rx="6" ry="3" fill="${AMBER}" />`,
	// a house with a server rack inside
	'self-hosting-homelab': `
		<path d="M8 30L32 10l24 20" fill="none" stroke="${RUST}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M14 26v26a2 2 0 0 0 2 2h32a2 2 0 0 0 2-2V26" fill="var(--panel)" stroke="var(--border)" stroke-width="2" stroke-linejoin="round" />
		<rect x="21" y="30" width="22" height="7" rx="2" fill="var(--bg-deep)" stroke="var(--border)" stroke-width="1.5" />
		<rect x="21" y="40" width="22" height="7" rx="2" fill="var(--bg-deep)" stroke="var(--border)" stroke-width="1.5" />
		<circle cx="25.5" cy="33.5" r="1.8" fill="${GREEN}" />
		<circle cx="25.5" cy="43.5" r="1.8" fill="${GREEN}" />
		<rect x="30" y="32.5" width="9" height="2" rx="1" fill="var(--fg-dim)" />
		<rect x="30" y="42.5" width="6" height="2" rx="1" fill="var(--fg-dim)" />`,
	// a calendar page with a checked day
	'personal-organizers': `
		<rect x="10" y="14" width="44" height="40" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M10 19a5 5 0 0 1 5-5h34a5 5 0 0 1 5 5v7H10z" fill="${RUST}" />
		<line x1="21" y1="9" x2="21" y2="18" stroke="var(--fg-dim)" stroke-width="3.5" stroke-linecap="round" />
		<line x1="43" y1="9" x2="43" y2="18" stroke="var(--fg-dim)" stroke-width="3.5" stroke-linecap="round" />
		<rect x="16" y="31" width="7" height="6" rx="1.5" fill="var(--fg-dim)" />
		<rect x="28.5" y="31" width="7" height="6" rx="1.5" fill="var(--fg-dim)" />
		<rect x="41" y="31" width="7" height="6" rx="1.5" fill="var(--fg-dim)" />
		<rect x="16" y="42" width="7" height="6" rx="1.5" fill="var(--fg-dim)" />
		<rect x="28" y="41" width="8" height="8" rx="2" fill="${GREEN}" />
		<polyline points="30 45 31.8 47 34.5 43" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
	// a pull request: two branches, an arrow and a merge target
	'github-gitlab-cli': `
		<line x1="18" y1="18" x2="18" y2="46" stroke="${BLUE}" stroke-width="4" stroke-linecap="round" />
		<circle cx="18" cy="15" r="5.5" fill="var(--bg-deep)" stroke="${BLUE}" stroke-width="3.5" />
		<circle cx="18" cy="49" r="5.5" fill="var(--bg-deep)" stroke="${BLUE}" stroke-width="3.5" />
		<path d="M46 43V24a6 6 0 0 0-6-6H29" fill="none" stroke="${PURPLE}" stroke-width="4" stroke-linecap="round" />
		<polyline points="34 12 28 18 34 24" fill="none" stroke="${PURPLE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		<circle cx="46" cy="49" r="5.5" fill="var(--bg-deep)" stroke="${GREEN}" stroke-width="3.5" />`,
	// two-pane commander: file lists side by side, a highlighted row in each
	'terminal-file-managers': `
		<rect x="8" y="12" width="48" height="40" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<line x1="32" y1="12" x2="32" y2="52" stroke="var(--border)" stroke-width="2" />
		<path d="M13 18a2 2 0 0 1 2-2h4l2 2.5h6a2 2 0 0 1 2 2V23H13z" fill="${AMBER}" />
		<path d="M37 18a2 2 0 0 1 2-2h4l2 2.5h6a2 2 0 0 1 2 2V23H37z" fill="${AMBER}" />
		<rect x="13" y="28" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="12" y="34" width="17" height="5" rx="1.5" fill="${BLUE}" />
		<rect x="13" y="43" width="11" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="37" y="28" width="12" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="37" y="35" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="36" y="41" width="17" height="5" rx="1.5" fill="${GREEN}" />`,
	// code brackets under a magnifying glass with a check mark
	'code-analysis': `
		<polyline points="16 18 8 28 16 38" fill="none" stroke="${BLUE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		<polyline points="34 18 42 28 34 38" fill="none" stroke="${BLUE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		<circle cx="36" cy="38" r="12" fill="var(--panel)" stroke="${AMBER}" stroke-width="4" />
		<line x1="45" y1="47" x2="54" y2="56" stroke="${AMBER}" stroke-width="5" stroke-linecap="round" />
		<polyline points="30 38 34.5 42.5 42 34" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />`,
	// a gamepad with a d-pad and two buttons
	'terminal-games': `
		<path d="M18 20h28a12 12 0 0 1 12 12v4a10 10 0 0 1-18 6l-2-3H26l-2 3a10 10 0 0 1-18-6v-4a12 12 0 0 1 12-12z" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="16" y="28" width="4" height="12" rx="1" fill="${BLUE}" />
		<rect x="12" y="32" width="12" height="4" rx="1" fill="${BLUE}" />
		<circle cx="44" cy="30" r="3" fill="${RUST}" />
		<circle cx="50" cy="36" r="3" fill="${GREEN}" />
		<rect x="29" y="27" width="6" height="3" rx="1.5" fill="var(--fg-dim)" />`,
	// a shield with a keyhole
	'security-tools': `
		<path d="M32 8l20 7v14c0 13-8.5 22-20 27C20.5 51 12 42 12 29V15z" fill="${GREEN}" />
		<path d="M32 14l14 5v10c0 9.5-6 16.5-14 20.5C24 45.5 18 38.5 18 29V19z" fill="var(--panel)" />
		<circle cx="32" cy="28" r="5" fill="${AMBER}" />
		<path d="M29.5 31h5l1.5 10h-8z" fill="${AMBER}" />`,
	// a prompt with a lightning bolt
	'shell-power-ups': `
		<rect x="8" y="12" width="48" height="40" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<polyline points="15 24 21 29 15 34" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="24" y="31" width="10" height="4" rx="2" fill="var(--fg-dim)" />
		<path d="M44 16l-9 18h7l-3 14 11-20h-7l4-12z" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="1.5" stroke-linejoin="round" />`,
	// a terminal window with a record dot and a camera shutter
	'terminal-recording': `
		<rect x="8" y="12" width="40" height="32" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<line x1="8" y1="22" x2="48" y2="22" stroke="var(--border)" stroke-width="2" />
		<circle cx="14" cy="17" r="2.4" fill="${RUST}" />
		<polyline points="14 28 19 32 14 36" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="22" y="33" width="12" height="3.5" rx="1.75" fill="var(--fg-dim)" />
		<circle cx="46" cy="44" r="11" fill="${RUST}" stroke="var(--bg-deep)" stroke-width="2.5" />
		<circle cx="46" cy="44" r="4.5" fill="var(--bg-deep)" />`,
	// a chip with a chat bubble
	'local-llms': `
		<rect x="12" y="16" width="30" height="30" rx="4" fill="${PURPLE}" />
		<path d="M18 12v4M27 12v4M36 12v4M18 46v4M27 46v4M36 46v4M8 22h4M8 31h4M8 40h4" stroke="var(--fg-dim)" stroke-width="2.5" stroke-linecap="round" />
		<rect x="19" y="23" width="16" height="16" rx="2" fill="var(--panel)" />
		<path d="M38 30h16a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-6l-6 5v-5h-4a4 4 0 0 1-4-4V34a4 4 0 0 1 4-4z" fill="${TEAL}" stroke="var(--bg-deep)" stroke-width="2" />
		<circle cx="41" cy="39" r="1.8" fill="var(--bg-deep)" />
		<circle cx="46" cy="39" r="1.8" fill="var(--bg-deep)" />
		<circle cx="51" cy="39" r="1.8" fill="var(--bg-deep)" />`,
	// a cloud with sync arrows above a drive
	'backup-sync': `
		<path d="M20 30a10 10 0 0 1 1-20 13 13 0 0 1 24 3 8.5 8.5 0 0 1-1 17z" fill="${BLUE}" />
		<path d="M27 19a6 6 0 0 1 10 0" fill="none" stroke="var(--bg-deep)" stroke-width="2.5" stroke-linecap="round" />
		<polyline points="37 15 37 19 33 19" fill="none" stroke="var(--bg-deep)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
		<line x1="32" y1="30" x2="32" y2="38" stroke="var(--fg-dim)" stroke-width="3" stroke-dasharray="2 3" />
		<rect x="10" y="38" width="44" height="16" rx="4" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<circle cx="46" cy="46" r="2.5" fill="${GREEN}" />
		<rect x="16" y="44.5" width="18" height="3" rx="1.5" fill="var(--fg-dim)" />`,
	// stacked runtime boxes and a wrench
	'dev-environment': `
		<rect x="10" y="38" width="30" height="14" rx="3" fill="${GREEN}" />
		<rect x="14" y="24" width="30" height="14" rx="3" fill="${BLUE}" stroke="var(--bg-deep)" stroke-width="2" />
		<rect x="18" y="10" width="30" height="14" rx="3" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="2" />
		<rect x="22" y="15.5" width="10" height="3" rx="1.5" fill="var(--bg-deep)" />
		<path d="M50 30a6 6 0 0 0-7.5 7.5L33 47l4 4 9.5-9.5A6 6 0 0 0 54 34l-3.5 3.5-3-1-1-3z" fill="var(--fg-dim)" stroke="var(--bg-deep)" stroke-width="1.5" stroke-linejoin="round" />`,
	// three agent panes side by side with a sparkle
	'ai-agent-tooling': `
		<rect x="7" y="16" width="16" height="36" rx="3" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="24" y="16" width="16" height="36" rx="3" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="41" y="16" width="16" height="36" rx="3" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="10" y="22" width="10" height="3" rx="1.5" fill="${GREEN}" />
		<rect x="27" y="22" width="10" height="3" rx="1.5" fill="${AMBER}" />
		<rect x="44" y="22" width="10" height="3" rx="1.5" fill="${BLUE}" />
		<rect x="10" y="29" width="7" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="27" y="29" width="7" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="44" y="29" width="7" height="3" rx="1.5" fill="var(--fg-dim)" />
		<path d="M48 4C48.8 9.5 50 11 56 12C50 13 48.8 14.5 48 20C47.2 14.5 46 13 40 12C46 11 47.2 9.5 48 4Z" fill="${PURPLE}" stroke="var(--bg-deep)" stroke-width="1.5" />`,
	// curly braces around key/value pairs
	'json-tools': `
		<path d="M16 12h-2a3 3 0 0 0-3 3v11l-4 6 4 6v11a3 3 0 0 0 3 3h2" fill="none" stroke="${AMBER}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M48 12h2a3 3 0 0 1 3 3v11l4 6-4 6v11a3 3 0 0 1-3 3h-2" fill="none" stroke="${AMBER}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="20" y="19" width="9" height="5" rx="1.5" fill="${BLUE}" />
		<rect x="32" y="19" width="12" height="5" rx="1.5" fill="var(--fg-dim)" />
		<rect x="20" y="29.5" width="9" height="5" rx="1.5" fill="${BLUE}" />
		<rect x="32" y="29.5" width="8" height="5" rx="1.5" fill="${GREEN}" />
		<rect x="20" y="40" width="9" height="5" rx="1.5" fill="${BLUE}" />
		<rect x="32" y="40" width="12" height="5" rx="1.5" fill="var(--fg-dim)" />`,
	// a spreadsheet grid with a selected cell
	'csv-spreadsheet-tools': `
		<rect x="8" y="10" width="48" height="44" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M8 15a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v5H8z" fill="${GREEN}" />
		<line x1="8" y1="31" x2="56" y2="31" stroke="var(--border)" stroke-width="2" />
		<line x1="8" y1="42" x2="56" y2="42" stroke="var(--border)" stroke-width="2" />
		<line x1="22" y1="20" x2="22" y2="54" stroke="var(--border)" stroke-width="2" />
		<line x1="39" y1="20" x2="39" y2="54" stroke="var(--border)" stroke-width="2" />
		<rect x="22" y="31" width="17" height="11" fill="${GREEN}" fill-opacity="0.25" stroke="${GREEN}" stroke-width="2.5" />`,
	// a struck-out word replaced by a new one
	'text-wrangling': `
		<rect x="8" y="14" width="20" height="8" rx="2" fill="${RUST}" fill-opacity="0.25" />
		<rect x="11" y="16.5" width="14" height="3" rx="1.5" fill="${RUST}" />
		<line x1="9" y1="18" x2="27" y2="18" stroke="${RUST}" stroke-width="2" />
		<rect x="31" y="15.5" width="25" height="5" rx="2" fill="var(--fg-dim)" />
		<path d="M18 26v8a4 4 0 0 0 4 4h10" fill="none" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<polyline points="29 33 34 38 29 43" fill="none" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="36" y="34" width="20" height="8" rx="2" fill="${GREEN}" fill-opacity="0.25" />
		<rect x="39" y="36.5" width="14" height="3" rx="1.5" fill="${GREEN}" />
		<rect x="8" y="48" width="32" height="4" rx="2" fill="var(--fg-dim)" fill-opacity="0.6" />`,
	// a globe under a magnifying glass
	'dns-network-diagnostics': `
		<circle cx="27" cy="27" r="18" fill="${BLUE}" />
		<ellipse cx="27" cy="27" rx="7" ry="18" fill="none" stroke="var(--bg-deep)" stroke-width="2" />
		<line x1="9" y1="27" x2="45" y2="27" stroke="var(--bg-deep)" stroke-width="2" />
		<path d="M12 18h30M12 36h30" stroke="var(--bg-deep)" stroke-width="2" />
		<circle cx="42" cy="42" r="9" fill="var(--panel)" stroke="${AMBER}" stroke-width="4" />
		<line x1="48.5" y1="48.5" x2="56" y2="56" stroke="${AMBER}" stroke-width="5" stroke-linecap="round" />`,
	// four dashboard panels: gauge, bars, sparkline and stat
	'terminal-dashboards': `
		<rect x="8" y="8" width="22" height="22" rx="4" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="34" y="8" width="22" height="22" rx="4" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="8" y="34" width="22" height="22" rx="4" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="34" y="34" width="22" height="22" rx="4" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M13 24a6 6 0 0 1 12 0" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" />
		<rect x="38" y="20" width="4" height="6" rx="1" fill="${AMBER}" />
		<rect x="43" y="15" width="4" height="11" rx="1" fill="${AMBER}" />
		<rect x="48" y="12" width="4" height="14" rx="1" fill="${RUST}" />
		<polyline points="12 50 16 44 20 47 24 40 27 43" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="38" y="40" width="14" height="5" rx="1.5" fill="${PURPLE}" />
		<rect x="38" y="48" width="9" height="3" rx="1.5" fill="var(--fg-dim)" />`,
	// an open book with a pen
	'reading-writing': `
		<path d="M32 18c-6-5-15-6-24-4v34c9-2 18-1 24 4z" fill="${AMBER}" />
		<path d="M32 18c6-5 15-6 24-4v34c-9-2-18-1-24 4z" fill="#b9831f" />
		<path d="M14 22c5-1 9-.5 13 1.5M14 29c5-1 9-.5 13 1.5M14 36c5-1 9-.5 13 1.5" fill="none" stroke="var(--bg-deep)" stroke-width="2" stroke-linecap="round" stroke-opacity="0.5" />
		<path d="M50 6l6 6-17 17-8 2 2-8z" fill="${BLUE}" stroke="var(--bg-deep)" stroke-width="2" stroke-linejoin="round" />`,
	// a honeycomb cell around the kernel
	'ebpf-tools': `
		<path d="M32 6l22 12.5v25L32 56 10 43.5v-25z" fill="${AMBER}" />
		<path d="M32 17l12.5 7v14L32 45l-12.5-7V24z" fill="var(--bg-deep)" />
		<rect x="26" y="25" width="12" height="12" rx="2" fill="${BLUE}" />
		<path d="M29 25v-3M35 25v-3M29 40v-3M35 40v-3M26 28h-3M26 34h-3M41 28h-3M41 34h-3" stroke="${BLUE}" stroke-width="2" stroke-linecap="round" />`,
	// a sparkling pink gem
	'charm-tools': `
		<path d="M18 14h28l10 12-24 28L8 26z" fill="${PINK}" />
		<path d="M8 26h48M24 14l-4 12 12 28 12-28-4-12" fill="none" stroke="var(--bg-deep)" stroke-width="2" stroke-linejoin="round" stroke-opacity="0.6" />
		<path d="M54 4C54.6 8 55.5 9 59.5 9.5C55.5 10 54.6 11 54 15C53.4 11 52.5 10 48.5 9.5C52.5 9 53.4 8 54 4Z" fill="${AMBER}" />`,
	// a terminal window with a smile
	'beginner-friendly': `
		<rect x="8" y="12" width="48" height="40" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<line x1="8" y1="21" x2="56" y2="21" stroke="var(--border)" stroke-width="2" />
		<circle cx="14" cy="16.5" r="2" fill="${RUST}" />
		<circle cx="20" cy="16.5" r="2" fill="${AMBER}" />
		<circle cx="26" cy="16.5" r="2" fill="${GREEN}" />
		<circle cx="25" cy="31" r="3" fill="${GREEN}" />
		<circle cx="39" cy="31" r="3" fill="${GREEN}" />
		<path d="M22 39c5 6 15 6 20 0" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" />`,
	// a branch that forks and merges back
	'git-workflow': `
		<line x1="16" y1="10" x2="16" y2="54" stroke="var(--fg-dim)" stroke-width="4" stroke-linecap="round" />
		<path d="M16 20c0 8 24 6 24 14v0c0 8-24 6-24 14" fill="none" stroke="${RUST}" stroke-width="4" stroke-linecap="round" />
		<circle cx="16" cy="14" r="5" fill="${GREEN}" stroke="var(--bg-deep)" stroke-width="2" />
		<circle cx="40" cy="34" r="5" fill="${RUST}" stroke="var(--bg-deep)" stroke-width="2" />
		<circle cx="16" cy="50" r="5" fill="${BLUE}" stroke="var(--bg-deep)" stroke-width="2" />
		<path d="M47 22l4 4 7-8" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />`,
	// a video player with a download arrow
	'streaming-downloading': `
		<rect x="6" y="10" width="40" height="30" rx="5" fill="${PURPLE}" />
		<path d="M21 18v14a1 1 0 0 0 1.5.85l11-7a1 1 0 0 0 0-1.7l-11-7A1 1 0 0 0 21 18z" fill="#fff" />
		<circle cx="45" cy="44" r="13" fill="${GREEN}" stroke="var(--bg-deep)" stroke-width="2.5" />
		<path d="M45 37v12M39.5 44.5L45 50l5.5-5.5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />`,
	// a microchip with pins
	'hardware-embedded': `
		<rect x="16" y="16" width="32" height="32" rx="4" fill="${TEAL}" />
		<rect x="24" y="24" width="16" height="16" rx="2" fill="var(--bg-deep)" fill-opacity="0.35" />
		<path d="M24 16V8M32 16V8M40 16V8M24 56v-8M32 56v-8M40 56v-8M16 24H8M16 32H8M16 40H8M56 24h-8M56 32h-8M56 40h-8" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<circle cx="22" cy="22" r="2" fill="#fff" />`,
	// request and response arrows with a lightning bolt for load
	'http-debugging-load-testing': `
		<rect x="6" y="10" width="40" height="34" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M12 21h24M30 16l6 5-6 5" fill="none" stroke="${BLUE}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M40 33H16M22 28l-6 5 6 5" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M48 26l-11 18h9l-3 14 13-20h-9l4-12z" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="2.5" stroke-linejoin="round" />`,
	// a magnifier over a grid of hex bytes
	'reverse-engineering': `
		<rect x="6" y="8" width="40" height="40" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="12" y="15" width="8" height="4" rx="1.5" fill="var(--fg-dim)" />
		<rect x="23" y="15" width="8" height="4" rx="1.5" fill="var(--fg-dim)" />
		<rect x="34" y="15" width="6" height="4" rx="1.5" fill="var(--fg-dim)" />
		<rect x="12" y="24" width="8" height="4" rx="1.5" fill="var(--fg-dim)" />
		<rect x="23" y="24" width="8" height="4" rx="1.5" fill="${RUST}" />
		<rect x="12" y="33" width="8" height="4" rx="1.5" fill="var(--fg-dim)" />
		<line x1="46" y1="46" x2="57" y2="57" stroke="${PURPLE}" stroke-width="7" stroke-linecap="round" />
		<circle cx="38" cy="38" r="12" fill="var(--bg-deep)" fill-opacity="0.6" stroke="${PURPLE}" stroke-width="5" />
		<rect x="33" y="36" width="10" height="4" rx="1.5" fill="${RUST}" />`,
	// a rising price chart with a coin
	'money-markets': `
		<rect x="6" y="8" width="44" height="40" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M12 40l9-10 7 6 9-13 8 5" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M45 22v-7h-7" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<circle cx="46" cy="46" r="12" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="2.5" />
		<circle cx="46" cy="46" r="8" fill="none" stroke="#b9831f" stroke-width="2" />
		<path d="M46 39.5v13M49.5 42.5c-1-1.6-7-1.8-7 .8s7 1.6 7 4.2-6 2.6-7 .8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />`,
	// a package box with a download badge
	'install-update-software': `
		<path d="M8 24l20-10 20 10v22L28 56 8 46z" fill="#b9831f" />
		<path d="M8 24l20 10 20-10" fill="none" stroke="var(--bg-deep)" stroke-width="2.5" stroke-linejoin="round" />
		<path d="M28 34v22L8 46V24z" fill="${AMBER}" />
		<path d="M18 19l20 10" stroke="var(--bg-deep)" stroke-width="2.5" stroke-opacity="0.5" />
		<circle cx="47" cy="17" r="11" fill="${GREEN}" stroke="var(--bg-deep)" stroke-width="2.5" />
		<path d="M47 11v11M42.5 17.5L47 22l4.5-4.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`,
	// a laptop with a sparkle
	'macos-tools': `
		<rect x="12" y="14" width="40" height="27" rx="3" fill="var(--panel)" stroke="var(--border)" stroke-width="2.5" />
		<path d="M6 45h52l-3 6H9z" fill="var(--fg-dim)" />
		<rect x="17" y="20" width="16" height="3" rx="1.5" fill="${BLUE}" />
		<rect x="17" y="26" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<path d="M42 23C42.7 28 43.8 29.4 49 30.2C43.8 31 42.7 32.4 42 37.5C41.3 32.4 40.2 31 35 30.2C40.2 29.4 41.3 28 42 23Z" fill="${AMBER}" />`,
};

// Keyed by slugified category name (see CATEGORIES in lib/schema.ts).
export const CATEGORY_ICONS: Record<string, string> = {
	// folder with a page sticking out
	'file-management': `
		<path d="M8 18a4 4 0 0 1 4-4h11l4 5h21a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#b9831f" />
		<rect x="16" y="17" width="32" height="22" rx="2" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="20" y="22" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<path d="M8 29a3 3 0 0 1 3-3h42a3 3 0 0 1 3 3l-2 18a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="${AMBER}" />`,
	// a cloud with upload and download arrows
	'backup-sync-transfer': `
		<path d="M18 44a10 10 0 0 1-1-19.9A14 14 0 0 1 44 20a11 11 0 0 1 3 24z" fill="${BLUE}" />
		<path d="M25 49V33M19.5 38.5L25 33l5.5 5.5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M39 31v16M33.5 41.5L39 47l5.5-5.5" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />`,
	// split terminal panes, tmux style
	'shell-terminal': `
		<rect x="8" y="10" width="48" height="44" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<line x1="32" y1="10" x2="32" y2="54" stroke="var(--border)" stroke-width="2" />
		<line x1="32" y1="32" x2="56" y2="32" stroke="var(--border)" stroke-width="2" />
		<polyline points="13 17 17.5 21 13 25" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="20" y="19" width="6" height="4" rx="1" fill="${RUST}" />
		<rect x="13" y="30" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="13" y="36" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="13" y="42" width="12" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="37" y="17" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="37" y="23" width="9" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="37" y="39" width="12" height="3" rx="1.5" fill="${BLUE}" />
		<rect x="37" y="45" width="8" height="3" rx="1.5" fill="${BLUE}" />`,
	// magnifier over a highlighted match
	'search': `
		<line x1="38" y1="38" x2="52" y2="52" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" />
		<circle cx="27" cy="27" r="15" fill="var(--panel)" stroke="${BLUE}" stroke-width="5" />
		<rect x="18" y="20" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="17" y="25.5" width="20" height="6" rx="2" fill="${AMBER}" />
		<rect x="18" y="34" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />`,
	// gauge with a load bar underneath
	'system-monitoring': `
		<path d="M13 38 A19 19 0 0 1 22.5 21.5" fill="none" stroke="${GREEN}" stroke-width="6" />
		<path d="M22.5 21.5 A19 19 0 0 1 41.5 21.5" fill="none" stroke="${AMBER}" stroke-width="6" />
		<path d="M41.5 21.5 A19 19 0 0 1 51 38" fill="none" stroke="${RUST}" stroke-width="6" />
		<line x1="32" y1="38" x2="41.6" y2="26.5" stroke="var(--fg)" stroke-width="3.5" stroke-linecap="round" />
		<circle cx="32" cy="38" r="4" fill="var(--fg)" />
		<rect x="13" y="47" width="38" height="5" rx="2.5" fill="var(--border)" />
		<rect x="13" y="47" width="24" height="5" rx="2.5" fill="${GREEN}" />`,
	// checklist
	'productivity': `
		<rect x="11" y="12" width="11" height="11" rx="3" fill="${GREEN}" />
		<polyline points="13.8 17.5 16 19.7 19.5 15.2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="27" y="15.5" width="24" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="11" y="27" width="11" height="11" rx="3" fill="${GREEN}" />
		<polyline points="13.8 32.5 16 34.7 19.5 30.2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="27" y="30.5" width="18" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="12" y="43" width="9" height="9" rx="2.5" fill="none" stroke="${AMBER}" stroke-width="2.5" />
		<rect x="27" y="45.5" width="22" height="4" rx="2" fill="var(--fg)" />`,
	// spiral notebook and a pencil
	'notes-documents': `
		<rect x="15" y="9" width="32" height="46" rx="3" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="11" y="15" width="8" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="11" y="25" width="8" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="11" y="35" width="8" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="11" y="45" width="8" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="23" y="15" width="14" height="4" rx="2" fill="${RUST}" />
		<rect x="23" y="24" width="18" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="23" y="30" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<g transform="rotate(-45 45 43)">
			<rect x="35" y="39.5" width="18" height="7" rx="1" fill="${AMBER}" />
			<rect x="52" y="39.5" width="5" height="7" rx="1.5" fill="${PINK}" />
			<polygon points="35 39.5 35 46.5 29.5 43" fill="var(--fg-dim)" />
		</g>`,
	// </> brackets
	'development-tools': `
		<polyline points="21 19 9 32 21 45" fill="none" stroke="${BLUE}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
		<polyline points="43 19 55 32 43 45" fill="none" stroke="${PURPLE}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
		<line x1="36.5" y1="14" x2="27.5" y2="50" stroke="${AMBER}" stroke-width="5.5" stroke-linecap="round" />`,
	// request out, response back
	'http-api-clients': `
		<circle cx="12" cy="22" r="4.5" fill="${AMBER}" />
		<line x1="19" y1="22" x2="48" y2="22" stroke="${GREEN}" stroke-width="5" stroke-linecap="round" />
		<polyline points="41 15 49 22 41 29" fill="none" stroke="${GREEN}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
		<circle cx="52" cy="42" r="4.5" fill="${PURPLE}" />
		<line x1="45" y1="42" x2="16" y2="42" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" />
		<polyline points="23 35 15 42 23 49" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />`,
	// tilted square with a branch, after the git mark
	'git': `
		<rect x="16" y="16" width="32" height="32" rx="6" transform="rotate(45 32 32)" fill="${RUST}" />
		<line x1="27" y1="23" x2="27" y2="41" stroke="#fff" stroke-width="3.5" stroke-linecap="round" />
		<line x1="27" y1="26" x2="39" y2="33" stroke="#fff" stroke-width="3.5" stroke-linecap="round" />
		<circle cx="27" cy="23" r="3.5" fill="#fff" />
		<circle cx="27" cy="41" r="3.5" fill="#fff" />
		<circle cx="39" cy="33" r="3.5" fill="#fff" />`,
	// hub-and-spoke topology
	'networking': `
		<path d="M32 32L14 16M32 32L50 16M32 32L14 48M32 32L50 48" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<circle cx="14" cy="16" r="6" fill="${GREEN}" />
		<circle cx="50" cy="16" r="6" fill="${AMBER}" />
		<circle cx="14" cy="48" r="6" fill="${PURPLE}" />
		<circle cx="50" cy="48" r="6" fill="${TEAL}" />
		<circle cx="32" cy="32" r="8.5" fill="${BLUE}" stroke="var(--bg-deep)" stroke-width="2.5" />`,
	// envelope and a chat bubble
	// a terminal prompt with a padlock
	'ssh-remote-access': `
		<rect x="7" y="12" width="38" height="30" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<polyline points="13 22 18 26 13 30" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="21" y="28" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<path d="M41 36v-4a6 6 0 0 1 12 0v4" fill="none" stroke="var(--fg-dim)" stroke-width="3.5" stroke-linecap="round" />
		<rect x="36" y="35" width="22" height="18" rx="3" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="2.5" />
		<circle cx="47" cy="42.5" r="2.5" fill="var(--bg-deep)" />
		<rect x="46" y="44" width="2" height="5" rx="1" fill="var(--bg-deep)" />`,
	'email-chat-feeds': `
		<rect x="7" y="13" width="40" height="29" rx="4" fill="${BLUE}" />
		<polyline points="10 17 27 30 44 17" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M38 33h16a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-7l-5 4.5V51h-4a4 4 0 0 1-4-4V37a4 4 0 0 1 4-4z" fill="${GREEN}" stroke="var(--bg-deep)" stroke-width="2.5" stroke-linejoin="round" />
		<circle cx="40" cy="42" r="1.8" fill="#fff" />
		<circle cx="46" cy="42" r="1.8" fill="#fff" />
		<circle cx="52" cy="42" r="1.8" fill="#fff" />`,
	// editor buffer: gutter, highlighted code, cursor and a mode line
	'text-editors': `
		<rect x="8" y="10" width="48" height="44" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<line x1="18" y1="10" x2="18" y2="46" stroke="var(--border)" stroke-width="2" />
		<line x1="8" y1="46" x2="56" y2="46" stroke="var(--border)" stroke-width="2" />
		<rect x="11" y="16" width="4" height="3" rx="1" fill="var(--fg-dim)" />
		<rect x="11" y="24" width="4" height="3" rx="1" fill="var(--fg-dim)" />
		<rect x="11" y="32" width="4" height="3" rx="1" fill="var(--fg-dim)" />
		<rect x="11" y="40" width="4" height="3" rx="1" fill="var(--fg-dim)" />
		<rect x="22" y="16" width="10" height="3" rx="1.5" fill="${PURPLE}" />
		<rect x="35" y="16" width="14" height="3" rx="1.5" fill="${BLUE}" />
		<rect x="26" y="24" width="20" height="3" rx="1.5" fill="${AMBER}" />
		<rect x="26" y="32" width="12" height="3" rx="1.5" fill="${GREEN}" />
		<rect x="22" y="40" width="8" height="3" rx="1.5" fill="${PURPLE}" />
		<rect x="33" y="38" width="3" height="7" rx="1" fill="${RUST}" />
		<rect x="12" y="48.5" width="12" height="3" rx="1.5" fill="${AMBER}" />`,
	// headphones around an equalizer
	'music-audio': `
		<path d="M14 38v-5a18 18 0 0 1 36 0v5" fill="none" stroke="${PINK}" stroke-width="5" stroke-linecap="round" />
		<rect x="9" y="34" width="11" height="18" rx="4.5" fill="${PINK}" />
		<rect x="44" y="34" width="11" height="18" rx="4.5" fill="${PINK}" />
		<rect x="25" y="40" width="3.5" height="10" rx="1.75" fill="${TEAL}" />
		<rect x="30.25" y="34" width="3.5" height="16" rx="1.75" fill="${BLUE}" />
		<rect x="35.5" y="42" width="3.5" height="8" rx="1.75" fill="${PURPLE}" />`,
	// video player with a scrubber
	'video-images': `
		<rect x="8" y="11" width="48" height="33" rx="5" fill="${PURPLE}" />
		<path d="M27.5 20.5v14a1 1 0 0 0 1.5.85l11.5-7a1 1 0 0 0 0-1.7l-11.5-7a1 1 0 0 0-1.5.85z" fill="#fff" />
		<rect x="8" y="50" width="48" height="4" rx="2" fill="var(--border)" />
		<rect x="8" y="50" width="28" height="4" rx="2" fill="${RUST}" />
		<circle cx="36" cy="52" r="4" fill="var(--fg)" />`,
	// shield with a check
	'security': `
		<path d="M32 8l20 7v15c0 13-9 21-20 26-11-5-20-13-20-26V15z" fill="${GREEN}" stroke="${GREEN}" stroke-width="2" stroke-linejoin="round" />
		<polyline points="23 32 29.5 38.5 42 26" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />`,
	// cloud feeding three containers
	'devops-cloud': `
		<path d="M19 40h27a8.5 8.5 0 0 0 1-16.95A14 14 0 0 0 20.5 21 9.5 9.5 0 0 0 19 40z" fill="${BLUE}" />
		<path d="M18 40v5M32 40v5M46 40v5" stroke="var(--fg-dim)" stroke-width="2.5" stroke-linecap="round" />
		<rect x="12" y="45" width="12" height="9" rx="2" fill="${AMBER}" />
		<rect x="26" y="45" width="12" height="9" rx="2" fill="${GREEN}" />
		<rect x="40" y="45" width="12" height="9" rx="2" fill="${RUST}" />`,
	// database cylinder
	// a table with a JSON brace badge
	'data-processing': `
		<rect x="8" y="12" width="40" height="34" rx="4" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M8 16a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v5H8z" fill="${TEAL}" />
		<line x1="8" y1="31" x2="48" y2="31" stroke="var(--border)" stroke-width="2" />
		<line x1="21" y1="21" x2="21" y2="46" stroke="var(--border)" stroke-width="2" />
		<line x1="34" y1="21" x2="34" y2="46" stroke="var(--border)" stroke-width="2" />
		<rect x="32" y="34" width="24" height="20" rx="4" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="2.5" />
		<path d="M41 38c-2 0-2.5 1-2.5 3s-.5 3-2.5 3c2 0 2.5 1 2.5 3s.5 3 2.5 3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M47 38c2 0 2.5 1 2.5 3s.5 3 2.5 3c-2 0-2.5 1-2.5 3s-.5 3-2.5 3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />`,
	// database cylinder
	'databases-sql': `
		<path d="M15 16v32c0 3.3 7.6 6 17 6s17-2.7 17-6V16z" fill="${TEAL}" />
		<path d="M15 27c0 3.3 7.6 6 17 6s17-2.7 17-6M15 38c0 3.3 7.6 6 17 6s17-2.7 17-6" fill="none" stroke="var(--bg-deep)" stroke-width="2.5" />
		<ellipse cx="32" cy="16" rx="17" ry="6" fill="${TEAL}" />
		<ellipse cx="32" cy="16" rx="17" ry="6" fill="#fff" fill-opacity="0.35" />
		<circle cx="42" cy="30" r="1.8" fill="#fff" />
		<circle cx="42" cy="41" r="1.8" fill="#fff" />`,
	// log lines with timestamps and levels, the error row highlighted
	'logs': `
		<rect x="8" y="10" width="48" height="44" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="11" y="38" width="42" height="10" rx="2" fill="${RUST}" fill-opacity="0.18" />
		<rect x="13" y="17" width="8" height="3" rx="1.5" fill="var(--fg-dim)" fill-opacity="0.6" />
		<rect x="24" y="16.5" width="6" height="4" rx="1.5" fill="${GREEN}" />
		<rect x="33" y="17" width="18" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="13" y="25" width="8" height="3" rx="1.5" fill="var(--fg-dim)" fill-opacity="0.6" />
		<rect x="24" y="24.5" width="6" height="4" rx="1.5" fill="${GREEN}" />
		<rect x="33" y="25" width="13" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="13" y="33" width="8" height="3" rx="1.5" fill="var(--fg-dim)" fill-opacity="0.6" />
		<rect x="24" y="32.5" width="6" height="4" rx="1.5" fill="${AMBER}" />
		<rect x="33" y="33" width="16" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="13" y="41.5" width="8" height="3" rx="1.5" fill="var(--fg-dim)" fill-opacity="0.6" />
		<rect x="24" y="41" width="6" height="4" rx="1.5" fill="${RUST}" />
		<rect x="33" y="41.5" width="11" height="3" rx="1.5" fill="var(--fg)" />`,
	// gamepad
	'fun-eye-candy': `
		<path d="M20 19h24a12 12 0 0 1 11.6 9l3 12a7 7 0 0 1-12 6.2l-5-6.2H22.4l-5 6.2a7 7 0 0 1-12-6.2l3-12A12 12 0 0 1 20 19z" fill="${PURPLE}" />
		<rect x="17" y="25" width="4" height="12" rx="1" fill="#fff" />
		<rect x="13" y="29" width="12" height="4" rx="1" fill="#fff" />
		<circle cx="44" cy="26.5" r="2.8" fill="${AMBER}" />
		<circle cx="49.5" cy="31.5" r="2.8" fill="${GREEN}" />
		<circle cx="38.5" cy="31.5" r="2.8" fill="${TEAL}" />
		<circle cx="44" cy="36.5" r="2.8" fill="${RUST}" />`,
	// friendly robot head
	'ai': `
		<line x1="32" y1="20" x2="32" y2="13" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<circle cx="32" cy="11" r="3.5" fill="${AMBER}" />
		<rect x="8" y="30" width="6" height="12" rx="2.5" fill="${BLUE}" />
		<rect x="50" y="30" width="6" height="12" rx="2.5" fill="${BLUE}" />
		<rect x="13" y="20" width="38" height="31" rx="9" fill="${PURPLE}" />
		<rect x="20" y="29" width="8" height="9" rx="3" fill="#fff" />
		<rect x="36" y="29" width="8" height="9" rx="3" fill="#fff" />
		<rect x="25" y="42" width="14" height="3.5" rx="1.75" fill="#fff" fill-opacity="0.85" />`,
	// toolbox
	'utilities-other': `
		<path d="M24 24v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6" fill="none" stroke="var(--fg-dim)" stroke-width="4" stroke-linecap="round" />
		<rect x="8" y="24" width="48" height="28" rx="4" fill="${RUST}" />
		<line x1="8" y1="34" x2="56" y2="34" stroke="var(--bg-deep)" stroke-width="2.5" />
		<rect x="28" y="30" width="8" height="8" rx="1.5" fill="${AMBER}" />`,
};

// Alternatives whose original app has a logo show that logo (from simple-icons,
// like the language tiles); the rest get a drawing of what the classic command
// does. Both keyed by alternative slug (see ALTERNATIVES in lib/guides.ts).
export const ALTERNATIVE_BRANDS: Record<string, Pick<SimpleIcon, 'hex' | 'path'>> = {
	'ctrl-r': siGnubash,
	'vim': siVim,
	'tmux': siTmux,
	'postman': siPostman,
	'docker-desktop': siDocker,
	'spotify': siSpotify,
	'obsidian': siObsidian,
	'wireshark': siWireshark,
	'thunderbird': siThunderbird,
	'curl': siCurl,
	'dbeaver': siDbeaver,
	'lens': siLens,
	'jq': siJson,
	'nvidia-smi': siNvidia,
	'github-desktop': siGithub,
	'slack': siWhatsapp,
	'wetransfer': siWetransfer,
	'google-calendar': siGooglecalendar,
	// OpenAI logo from simple-icons 13; later versions no longer ship it.
	'chatgpt': { hex: '412991', path: 'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z' },
};

export const ALTERNATIVE_ICONS: Record<string, string> = {
	// an icon view: folders and files in a grid
	'ls': `
		<path d="M12 14a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2z" fill="${AMBER}" />
		<rect x="14" y="31" width="16" height="3" rx="1.5" fill="var(--fg-dim)" />
		<path d="M36 12a2 2 0 0 1 2-2h8l6 6v10a2 2 0 0 1-2 2H38a2 2 0 0 1-2-2z" fill="${BLUE}" />
		<rect x="36" y="31" width="16" height="3" rx="1.5" fill="var(--fg-dim)" />
		<path d="M14 36a2 2 0 0 1 2-2h8l6 6v10a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" fill="${GREEN}" />
		<rect x="14" y="55" width="16" height="3" rx="1.5" fill="var(--fg-dim)" />
		<path d="M34 38a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H36a2 2 0 0 1-2-2z" fill="${PURPLE}" />
		<rect x="36" y="55" width="16" height="3" rx="1.5" fill="var(--fg-dim)" />`,
	// highlighted matches and a lightning bolt for speed
	'grep': `
		<rect x="10" y="14" width="26" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="10" y="23" width="10" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="22" y="22" width="14" height="6" rx="2" fill="${AMBER}" />
		<rect x="10" y="33" width="24" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="10" y="42" width="6" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="18" y="41" width="14" height="6" rx="2" fill="${AMBER}" />
		<rect x="34" y="42" width="6" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="10" y="51" width="18" height="4" rx="2" fill="var(--fg-dim)" fill-opacity="0.6" />
		<path d="M50 10L40 32h8l-4 22 12-28h-8z" fill="${RUST}" stroke="var(--bg-deep)" stroke-width="2" stroke-linejoin="round" />`,
	// htop-style CPU meters over a load graph
	'top': `
		<rect x="10" y="11" width="44" height="5" rx="2.5" fill="var(--border)" />
		<rect x="10" y="11" width="34" height="5" rx="2.5" fill="${GREEN}" />
		<rect x="10" y="20" width="44" height="5" rx="2.5" fill="var(--border)" />
		<rect x="10" y="20" width="22" height="5" rx="2.5" fill="${AMBER}" />
		<rect x="10" y="29" width="44" height="5" rx="2.5" fill="var(--border)" />
		<rect x="10" y="29" width="40" height="5" rx="2.5" fill="${RUST}" />
		<path d="M10 52L17 46L23 49L30 40L36 44L43 36L49 41L54 38V54H10z" fill="${BLUE}" fill-opacity="0.25" />
		<polyline points="10 52 17 46 23 49 30 40 36 44 43 36 49 41 54 38" fill="none" stroke="${BLUE}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`,
	// a treemap of directory sizes
	'du': `
		<rect x="9" y="9" width="26" height="46" rx="3" fill="${RUST}" />
		<rect x="13" y="13" width="12" height="3" rx="1.5" fill="#fff" fill-opacity="0.85" />
		<rect x="37" y="9" width="18" height="22" rx="3" fill="${AMBER}" />
		<rect x="37" y="33" width="18" height="12" rx="3" fill="${BLUE}" />
		<rect x="37" y="47" width="8" height="8" rx="2" fill="${GREEN}" />
		<rect x="47" y="47" width="8" height="8" rx="2" fill="${PURPLE}" />`,
	// a dotted jump from one folder straight to another
	'cd': `
		<path d="M8 40a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" fill="var(--fg-dim)" />
		<path d="M36 40a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H38a2 2 0 0 1-2-2z" fill="${AMBER}" />
		<path d="M18 33C20 9 44 9 46 28" fill="none" stroke="${GREEN}" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 7" />
		<polyline points="41 26 46 32 51 26" fill="none" stroke="${GREEN}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />`,
	// side-by-side panes with removed and added lines
	'diff': `
		<rect x="8" y="10" width="22" height="44" rx="4" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="34" y="10" width="22" height="44" rx="4" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="12" y="15" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="11" y="21" width="16" height="7" rx="2" fill="${RUST}" fill-opacity="0.25" />
		<rect x="13" y="23" width="11" height="3" rx="1.5" fill="${RUST}" />
		<rect x="12" y="31" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="11" y="37" width="16" height="7" rx="2" fill="${RUST}" fill-opacity="0.25" />
		<rect x="13" y="39" width="8" height="3" rx="1.5" fill="${RUST}" />
		<rect x="12" y="47" width="12" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="38" y="15" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="37" y="21" width="16" height="7" rx="2" fill="${GREEN}" fill-opacity="0.25" />
		<rect x="39" y="23" width="12" height="3" rx="1.5" fill="${GREEN}" />
		<rect x="38" y="31" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="37" y="37" width="16" height="7" rx="2" fill="${GREEN}" fill-opacity="0.25" />
		<rect x="39" y="39" width="10" height="3" rx="1.5" fill="${GREEN}" />
		<rect x="38" y="47" width="12" height="3" rx="1.5" fill="var(--fg-dim)" />`,
	// signal rings travelling from one host to another
	'ping': `
		<path d="M14 38A12 12 0 0 1 26 50" fill="none" stroke="${GREEN}" stroke-width="4" stroke-linecap="round" />
		<path d="M14 28A22 22 0 0 1 36 50" fill="none" stroke="${TEAL}" stroke-width="4" stroke-linecap="round" stroke-opacity="0.8" />
		<path d="M14 18A32 32 0 0 1 46 50" fill="none" stroke="${BLUE}" stroke-width="4" stroke-linecap="round" stroke-opacity="0.6" />
		<circle cx="14" cy="50" r="5" fill="${GREEN}" />
		<circle cx="50" cy="14" r="5" fill="${RUST}" />`,
	// a plain buffer with the ^X shortcut bar
	'nano': `
		<rect x="8" y="10" width="48" height="44" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M8 16a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v2H8z" fill="var(--fg-dim)" />
		<rect x="13" y="23" width="26" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="13" y="29" width="18" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="13" y="35" width="22" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="37" y="33" width="3" height="7" rx="1" fill="${RUST}" />
		<rect x="12" y="43" width="9" height="7" rx="1.5" fill="var(--fg)" />
		<polyline points="14.5 48 16.5 45.5 18.5 48" fill="none" stroke="var(--bg-deep)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="23" y="45.5" width="8" height="2.5" rx="1.25" fill="var(--fg-dim)" />
		<rect x="34" y="43" width="9" height="7" rx="1.5" fill="var(--fg)" />
		<polyline points="36.5 48 38.5 45.5 40.5 48" fill="none" stroke="var(--bg-deep)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="45" y="45.5" width="7" height="2.5" rx="1.25" fill="var(--fg-dim)" />`,
	// a spreadsheet with a formula bar and a selected cell
	'excel': `
		<rect x="8" y="10" width="48" height="44" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M8 15a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v5H8z" fill="${GREEN}" />
		<rect x="12" y="13.5" width="7" height="3" rx="1.5" fill="#fff" />
		<rect x="22" y="13.5" width="22" height="3" rx="1.5" fill="#fff" fill-opacity="0.6" />
		<path d="M20 20v34M32 20v34M44 20v34M8 28.5h48M8 37h48M8 45.5h48" stroke="var(--border)" stroke-width="1.5" />
		<rect x="23" y="31.5" width="6" height="2.5" rx="1.25" fill="var(--fg-dim)" />
		<rect x="35" y="31.5" width="6" height="2.5" rx="1.25" fill="var(--fg-dim)" />
		<rect x="23" y="40" width="6" height="2.5" rx="1.25" fill="var(--fg-dim)" />
		<rect x="32" y="37" width="12" height="8.5" fill="${GREEN}" fill-opacity="0.15" stroke="${GREEN}" stroke-width="2.5" />
		<rect x="42.5" y="44" width="3.5" height="3.5" fill="${GREEN}" />`,
	// a logo, system info lines and the color palette row
	'neofetch': `
		<rect x="9" y="12" width="20" height="20" rx="5" fill="${BLUE}" />
		<polyline points="13.5 18 17.5 22 13.5 26" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="19" y="24.5" width="6" height="2.5" rx="1" fill="#fff" />
		<rect x="33" y="12" width="8" height="3" rx="1.5" fill="${BLUE}" />
		<rect x="43" y="12" width="11" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="33" y="18" width="6" height="3" rx="1.5" fill="${BLUE}" />
		<rect x="41" y="18" width="13" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="33" y="24" width="9" height="3" rx="1.5" fill="${BLUE}" />
		<rect x="44" y="24" width="8" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="33" y="30" width="7" height="3" rx="1.5" fill="${BLUE}" />
		<rect x="42" y="30" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="9" y="41" width="5.6" height="10" rx="1.5" fill="${RUST}" />
		<rect x="15.6" y="41" width="5.6" height="10" rx="1.5" fill="${AMBER}" />
		<rect x="22.2" y="41" width="5.6" height="10" rx="1.5" fill="${GREEN}" />
		<rect x="28.8" y="41" width="5.6" height="10" rx="1.5" fill="${TEAL}" />
		<rect x="35.4" y="41" width="5.6" height="10" rx="1.5" fill="${BLUE}" />
		<rect x="42" y="41" width="5.6" height="10" rx="1.5" fill="${PURPLE}" />
		<rect x="48.6" y="41" width="5.6" height="10" rx="1.5" fill="${PINK}" />`,
	// an IDE: activity bar, file tree, code, terminal and status bar
	'vscode': `
		<rect x="8" y="10" width="48" height="44" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M16 10v38M28 10v38M28 40h28" stroke="var(--border)" stroke-width="2" />
		<rect x="10" y="15" width="4" height="4" rx="1" fill="${BLUE}" />
		<rect x="10" y="23" width="4" height="4" rx="1" fill="var(--fg-dim)" />
		<rect x="10" y="31" width="4" height="4" rx="1" fill="var(--fg-dim)" />
		<rect x="19" y="15" width="7" height="2.5" rx="1.25" fill="${AMBER}" />
		<rect x="21" y="20" width="5" height="2.5" rx="1.25" fill="var(--fg-dim)" />
		<rect x="21" y="25" width="5" height="2.5" rx="1.25" fill="var(--fg-dim)" />
		<rect x="19" y="30" width="7" height="2.5" rx="1.25" fill="${AMBER}" />
		<rect x="31" y="15" width="12" height="2.5" rx="1.25" fill="${PURPLE}" />
		<rect x="34" y="21" width="16" height="2.5" rx="1.25" fill="${BLUE}" />
		<rect x="34" y="27" width="10" height="2.5" rx="1.25" fill="${AMBER}" />
		<rect x="31" y="33" width="6" height="2.5" rx="1.25" fill="${PURPLE}" />
		<polyline points="31 42.5 33.5 44.5 31 46.5" fill="none" stroke="${GREEN}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="36" y="43.5" width="8" height="2" rx="1" fill="var(--fg-dim)" />
		<path d="M8 48h48a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="${BLUE}" />`,
	// a log with a fresh line arriving and a follow arrow
	'tail': `
		<rect x="8" y="10" width="34" height="44" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M12 16h6M12 22h6M12 28h6M12 34h6M12 40h6M12 47h6" stroke="var(--fg-dim)" stroke-opacity="0.6" stroke-width="2.5" stroke-linecap="round" />
		<path d="M22 16h14M22 22h10M22 28h13M22 34h8M22 40h12" stroke="var(--fg-dim)" stroke-width="2.5" stroke-linecap="round" />
		<rect x="10.5" y="44" width="29" height="6" rx="2" fill="${GREEN}" fill-opacity="0.2" />
		<line x1="22" y1="47" x2="34" y2="47" stroke="${GREEN}" stroke-width="2.5" stroke-linecap="round" />
		<line x1="50" y1="13" x2="50" y2="43" stroke="${AMBER}" stroke-width="4" stroke-linecap="round" />
		<polyline points="44 38 50 44 56 38" fill="none" stroke="${AMBER}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="44" y="49" width="12" height="4" rx="2" fill="${AMBER}" />`,
	// a page of highlighted code being printed to the screen
	'cat': `
		<rect x="10" y="10" width="44" height="44" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M16 18h4M16 25h4M16 32h4M16 39h4M16 46h4" stroke="var(--fg-dim)" stroke-opacity="0.6" stroke-width="2.5" stroke-linecap="round" />
		<path d="M25 18h8" stroke="${PURPLE}" stroke-width="3" stroke-linecap="round" />
		<path d="M36 18h12" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<path d="M29 25h10" stroke="${BLUE}" stroke-width="3" stroke-linecap="round" />
		<path d="M29 32h6" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<path d="M38 32h8" stroke="${AMBER}" stroke-width="3" stroke-linecap="round" />
		<path d="M29 39h14" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" />
		<path d="M25 46h10" stroke="${RUST}" stroke-width="3" stroke-linecap="round" />`,
	// a grid of hex bytes with one selected
	'hexdump': `
		<rect x="8" y="12" width="48" height="40" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<path d="M14 21h6M14 31h6M14 41h6" stroke="var(--fg-dim)" stroke-opacity="0.6" stroke-width="3" stroke-linecap="round" />
		<path d="M25 21h5M34 21h5M43 21h5M25 31h5M43 31h5M25 41h5M34 41h5M43 41h5" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<rect x="32" y="27" width="9" height="8" rx="2" fill="${AMBER}" />
		<path d="M25 21h5" stroke="${BLUE}" stroke-width="3" stroke-linecap="round" />
		<path d="M43 41h5" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" />`,
	// a checklist of recipes with a play button
	'make': `
		<rect x="10" y="10" width="34" height="44" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<polyline points="15 20 18 23 23 17" fill="none" stroke="${GREEN}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="26" y="18.5" width="12" height="3" rx="1.5" fill="var(--fg-dim)" />
		<polyline points="15 31 18 34 23 28" fill="none" stroke="${GREEN}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="26" y="29.5" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<circle cx="19" cy="42" r="3" fill="none" stroke="var(--fg-dim)" stroke-width="2" />
		<rect x="26" y="40.5" width="12" height="3" rx="1.5" fill="var(--fg-dim)" />
		<circle cx="46" cy="44" r="11" fill="${RUST}" stroke="var(--bg-deep)" stroke-width="2.5" />
		<path d="M43 38.5v11l9-5.5z" fill="var(--bg-deep)" />`,
	// a radar sweep with discovered hosts
	'nmap': `
		<circle cx="32" cy="32" r="22" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<circle cx="32" cy="32" r="14" fill="none" stroke="var(--border)" stroke-width="2" />
		<circle cx="32" cy="32" r="6" fill="none" stroke="var(--border)" stroke-width="2" />
		<path d="M32 32L32 10A22 22 0 0 1 51 21z" fill="${GREEN}" fill-opacity="0.35" />
		<line x1="32" y1="32" x2="51" y2="21" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" />
		<circle cx="42" cy="17" r="3" fill="${AMBER}" />
		<circle cx="20" cy="40" r="3" fill="${BLUE}" />
		<circle cx="44" cy="42" r="3" fill="${RUST}" />`,
	// a cheatsheet card with a lightbulb
	'man': `
		<rect x="10" y="10" width="36" height="44" rx="5" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="16" y="17" width="16" height="4" rx="2" fill="${BLUE}" />
		<polyline points="16 28 19 30.5 16 33" fill="none" stroke="${GREEN}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="22" y="29" width="16" height="3" rx="1.5" fill="var(--fg-dim)" />
		<polyline points="16 38 19 40.5 16 43" fill="none" stroke="${GREEN}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="22" y="39" width="12" height="3" rx="1.5" fill="var(--fg-dim)" />
		<circle cx="47" cy="40" r="9" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="2.5" />
		<rect x="43.5" y="48" width="7" height="6" rx="1.5" fill="var(--fg-dim)" stroke="var(--bg-deep)" stroke-width="1.5" />`,
	// a magnifying glass over a folder
	'find': `
		<path d="M8 18a4 4 0 0 1 4-4h10l4 5h20a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="${AMBER}" />
		<circle cx="38" cy="38" r="10" fill="var(--panel)" stroke="${BLUE}" stroke-width="4" />
		<line x1="45" y1="45" x2="55" y2="55" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" />
		<rect x="33" y="36.5" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />`,
	// s/old/new/: a struck-out line and its replacement
	'sed': `
		<rect x="8" y="12" width="48" height="40" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<rect x="14" y="19" width="22" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="13" y="27" width="26" height="8" rx="2" fill="${RUST}" fill-opacity="0.25" />
		<rect x="15" y="29.5" width="22" height="3" rx="1.5" fill="${RUST}" />
		<line x1="13" y1="31" x2="39" y2="31" stroke="${RUST}" stroke-width="2" />
		<rect x="13" y="38" width="32" height="8" rx="2" fill="${GREEN}" fill-opacity="0.25" />
		<rect x="15" y="40.5" width="28" height="3" rx="1.5" fill="${GREEN}" />`,
	// a domain resolving to an address
	'dig': `
		<rect x="6" y="12" width="30" height="12" rx="3" fill="${BLUE}" />
		<rect x="10" y="16.5" width="20" height="3" rx="1.5" fill="#fff" fill-opacity="0.85" />
		<path d="M21 24v8a4 4 0 0 0 4 4h12" fill="none" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" />
		<polyline points="34 31 39 36 34 41" fill="none" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		<rect x="28" y="40" width="30" height="12" rx="3" fill="${GREEN}" />
		<rect x="32" y="44.5" width="6" height="3" rx="1.5" fill="#fff" fill-opacity="0.85" />
		<rect x="40" y="44.5" width="6" height="3" rx="1.5" fill="#fff" fill-opacity="0.85" />
		<rect x="48" y="44.5" width="6" height="3" rx="1.5" fill="#fff" fill-opacity="0.85" />`,
	// a socket list with a status light per connection
	'netstat': `
		<rect x="8" y="10" width="48" height="44" rx="6" fill="var(--panel)" stroke="var(--border)" stroke-width="2" />
		<circle cx="16" cy="20" r="3" fill="${GREEN}" />
		<rect x="22" y="18.5" width="14" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="40" y="18.5" width="10" height="3" rx="1.5" fill="${BLUE}" />
		<circle cx="16" cy="30" r="3" fill="${GREEN}" />
		<rect x="22" y="28.5" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="40" y="28.5" width="10" height="3" rx="1.5" fill="${BLUE}" />
		<circle cx="16" cy="40" r="3" fill="${AMBER}" />
		<rect x="22" y="38.5" width="16" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="40" y="38.5" width="10" height="3" rx="1.5" fill="${BLUE}" />
		<circle cx="16" cy="48" r="2.5" fill="${RUST}" />
		<rect x="22" y="46.5" width="12" height="3" rx="1.5" fill="var(--fg-dim)" fill-opacity="0.6" />`,
	// upload and download arrows over traffic bars
	'iftop': `
		<rect x="10" y="40" width="6" height="14" rx="2" fill="${BLUE}" />
		<rect x="19" y="32" width="6" height="22" rx="2" fill="${BLUE}" />
		<rect x="28" y="44" width="6" height="10" rx="2" fill="${BLUE}" />
		<rect x="37" y="28" width="6" height="26" rx="2" fill="${TEAL}" />
		<rect x="46" y="36" width="6" height="18" rx="2" fill="${TEAL}" />
		<path d="M20 24V8M13 14l7-7 7 7" fill="none" stroke="${GREEN}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M44 8v16M37 18l7 7 7-7" fill="none" stroke="${AMBER}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />`,
	// a list narrowing through a funnel to one match
	'fzf': `
		<rect x="10" y="8" width="20" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="34" y="8" width="20" height="4" rx="2" fill="var(--fg-dim)" />
		<rect x="16" y="15" width="32" height="4" rx="2" fill="var(--fg-dim)" fill-opacity="0.6" />
		<path d="M8 24h48L38 40v10l-12 6V40z" fill="${TEAL}" />
		<rect x="40" y="46" width="18" height="8" rx="2" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="2" />`,
	// a disk being swept clean with sparkles
	'cleanmymac': `
		<rect x="8" y="30" width="40" height="22" rx="4" fill="var(--fg-dim)" />
		<rect x="12" y="44" width="18" height="3" rx="1.5" fill="var(--bg-deep)" />
		<circle cx="41" cy="45" r="2.5" fill="${GREEN}" />
		<path d="M54 6L36 28" stroke="#b9831f" stroke-width="4" stroke-linecap="round" />
		<path d="M30 24l10 8-4 6-12-6z" fill="${AMBER}" stroke="var(--bg-deep)" stroke-width="2" stroke-linejoin="round" />
		<path d="M14 10C14.6 14 15.5 15 19.5 15.5C15.5 16 14.6 17 14 21C13.4 17 12.5 16 8.5 15.5C12.5 15 13.4 14 14 10Z" fill="${BLUE}" />
		<path d="M54 34C54.5 37 55.2 37.7 58 38C55.2 38.3 54.5 39 54 42C53.5 39 52.8 38.3 50 38C52.8 37.7 53.5 37 54 34Z" fill="${BLUE}" />`,
	// a word-processor page with a cursor
	'word': `
		<path d="M14 8h26l12 12v34a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="${BLUE}" />
		<path d="M40 8v9a3 3 0 0 0 3 3h9" fill="#fff" fill-opacity="0.4" />
		<rect x="17" y="27" width="28" height="3" rx="1.5" fill="#fff" fill-opacity="0.9" />
		<rect x="17" y="34" width="24" height="3" rx="1.5" fill="#fff" fill-opacity="0.9" />
		<rect x="17" y="41" width="18" height="3" rx="1.5" fill="#fff" fill-opacity="0.9" />
		<rect x="37" y="39" width="2.5" height="7" rx="1" fill="${AMBER}" />`,
	// a slide with a chart on an easel
	'powerpoint': `
		<rect x="6" y="8" width="52" height="34" rx="4" fill="${RUST}" />
		<rect x="11" y="14" width="20" height="4" rx="2" fill="#fff" fill-opacity="0.9" />
		<rect x="11" y="22" width="14" height="3" rx="1.5" fill="#fff" fill-opacity="0.7" />
		<rect x="37" y="26" width="5" height="10" rx="1" fill="#fff" />
		<rect x="44" y="20" width="5" height="16" rx="1" fill="#fff" />
		<path d="M32 42v6M32 48l-10 8M32 48l10 8" stroke="var(--fg-dim)" stroke-width="3.5" stroke-linecap="round" />`,
	// a folder branching into files and a subfolder
	'tree': `
		<path d="M15 22v30h12M15 34h12" fill="none" stroke="var(--fg-dim)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M8 11a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" fill="${AMBER}" />
		<rect x="31" y="29" width="8" height="10" rx="2" fill="${BLUE}" />
		<rect x="43" y="32.5" width="13" height="3" rx="1.5" fill="var(--fg-dim)" />
		<rect x="31" y="47" width="8" height="10" rx="2" fill="${GREEN}" />
		<rect x="43" y="50.5" width="10" height="3" rx="1.5" fill="var(--fg-dim)" />`,
	// two file panels with a copy arrow and the function-key bar
	'total-commander': `
		<rect x="7" y="10" width="24" height="36" rx="3" fill="${BLUE}" />
		<rect x="33" y="10" width="24" height="36" rx="3" fill="${BLUE}" />
		<path d="M12 17h13M12 31h10M12 38h12M38 17h11M38 24h13M38 38h9" stroke="#fff" stroke-opacity="0.8" stroke-width="3" stroke-linecap="round" />
		<rect x="10" y="21" width="18" height="6" rx="1.5" fill="${AMBER}" />
		<path d="M25 31h14M34 26l5 5-5 5" fill="none" stroke="${GREEN}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		<path d="M9 52h7M21 52h7M33 52h7M45 52h7" stroke="var(--fg-dim)" stroke-width="4" stroke-linecap="round" />`,
};
