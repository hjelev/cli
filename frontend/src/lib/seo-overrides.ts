// Hand-written search snippets for the tool pages that get the most search
// impressions (see Search Console → Performance → Pages), where the generated
// title/description undersell the tool or miss what people search for.
//   tagline     — replaces the generated part after "<name> — " in the <title>
//                 (keep it under ~60 chars minus the name)
//   description — replaces the whole generated meta description (≤ 160 chars)
//   blurb       — an original "In short" lead shown above the README-derived
//                 About text: who the tool is for and how it compares to its
//                 closest alternatives. Gives the page content GitHub doesn't have.
// Keyed by tool id (the file name in content/tools/).

export interface ToolSeo {
	tagline?: string;
	description?: string;
	blurb?: string;
}

export const TOOL_SEO: Record<string, ToolSeo> = {
	psmux: {
		tagline: 'tmux for Windows, PowerShell and cmd.exe',
		description:
			'psmux is a native tmux for Windows: split panes, sessions and tmux keybindings in PowerShell, Windows Terminal and cmd. Install: winget install psmux.',
		blurb:
			"If you live in PowerShell or Windows Terminal and miss tmux, psmux is the closest native option: it speaks tmux keybindings and runs on the Windows ConPTY API, so there is no WSL, Cygwin or MSYS2 layer in between. Choose it over Windows Terminal's built-in panes when you want detachable sessions that survive closing the window.",
	},
	opencode: {
		tagline: 'Open-source AI coding agent for the terminal',
		description:
			'OpenCode is an open-source AI coding agent for your terminal: plans, explores and edits code with any model. Install: brew install anomalyco/tap/opencode.',
		blurb:
			"OpenCode is an open-source, model-agnostic alternative to closed coding agents like Claude Code and Codex CLI: you bring your own provider and keys, and it plans, reads and edits code from a TUI. It suits developers who want to switch models freely or self-host, at the cost of tuning prompts and permissions yourself.",
	},
	cloc: {
		tagline: 'Count lines of code (Linux, macOS, Windows)',
		description:
			'cloc counts blank, comment and code lines in hundreds of languages. Install: brew install cloc, winget install AlDanial.Cloc or scoop install cloc.',
		blurb:
			"cloc is the long-standing standard for counting lines of code: a single Perl script that splits every file into blank, comment and code lines and recognises hundreds of languages. Newer Rust rewrites like tokei and scc are faster on huge monorepos, but cloc wins on language coverage and options such as diffing two versions of a codebase.",
	},
	gdu: {
		tagline: 'Fast disk usage analyzer TUI in Go',
		description:
			'gdu is a fast, interactive disk usage analyzer for the terminal, scanning SSDs in parallel. A visual du alternative. Install: brew install gdu.',
		blurb:
			"gdu answers “what is filling my disk?” faster than du: it scans directories in parallel, which pays off most on SSDs, then lets you browse the result and delete from the same screen. It is a close match for ncdu with better speed on large trees; pick dust instead if you only want a one-shot printed summary.",
	},
	jjui: {
		tagline: 'TUI for Jujutsu (jj) version control',
		description:
			'jjui is a terminal UI for Jujutsu (jj): browse the log, rebase, squash and split changes interactively. Install: brew install jjui, winget or go.',
		blurb:
			"jjui is the most complete terminal UI for Jujutsu (jj), the Git-compatible version control system. It turns jj's revision graph into something you can navigate and edit with the keyboard: rebase, squash, split and manage bookmarks without remembering revsets. Think of it as lazygit for jj users.",
	},
	termshark: {
		tagline: 'Wireshark TUI for the terminal',
		description:
			'termshark is a terminal UI for tshark: Wireshark-style packet capture and analysis in any terminal or over SSH. Install: brew install termshark.',
		blurb:
			"termshark brings Wireshark's three-pane packet view to the terminal, which makes it the tool to reach for on a headless server or over SSH, where the Wireshark GUI is not available. It drives tshark underneath, so it reads the same pcap files and display filters you already know from Wireshark.",
	},
	croft: {
		tagline: 'VS Code-style TUI editor and IDE in Rust',
		description:
			'croft is a VS Code-style three-pane editor and IDE that runs entirely in your terminal, shipped as a single static Rust binary. Install with cargo.',
		blurb:
			"croft aims for the feel of VS Code (file tree, editor and panel side by side, mouse support) but runs entirely in the terminal as a single static binary. It is aimed at people who want an IDE layout on remote machines without the modal editing of Vim, Helix or Neovim.",
	},
	wlctl: {
		tagline: 'Wi-Fi, Ethernet & VPN TUI for NetworkManager',
		description:
			'wlctl is a TUI for managing Wi-Fi, Ethernet and VPN connections through NetworkManager on Linux — impala-style UX, no iwd needed. Install: cargo install wlctl.',
		blurb:
			"wlctl is for Linux desktops that run NetworkManager, which covers GNOME, KDE, Ubuntu and Fedora, and whose users still want a keyboard-driven Wi-Fi TUI. It borrows the interface of impala, which only works with iwd, so you get the same workflow without replacing your network stack. It is a friendlier alternative to nmtui.",
	},
	rmpc: {
		tagline: 'Modern terminal MPD client with album art',
		description:
			'rmpc is a modern, configurable terminal MPD client in Rust with album art via terminal image protocols. Install: pacman -S rmpc or cargo binstall rmpc.',
		blurb:
			"rmpc is a modern alternative to ncmpcpp for controlling MPD (Music Player Daemon) from the terminal. It adds things ncmpcpp lacks, like album art drawn with Kitty or Sixel graphics, synced lyrics and a ranger-style column browser, while keeping Vim keybindings. It suits anyone who already runs MPD and wants a richer client.",
	},
	cliamp: {
		tagline: 'Winamp-style terminal music player',
		description:
			'cliamp is a retro, Winamp-inspired music player for the terminal, written in Go, for Linux, macOS and Windows. Install: brew install bjarneo/cliamp/cliamp.',
		blurb:
			"cliamp recreates the Winamp experience in a terminal: a spectrum visualizer, an equalizer and playlists, wrapped around a player that handles local files, internet radio, podcasts and media servers. Pick it for nostalgia and eye candy; pick cmus or rmpc if you want a minimal library manager.",
	},
	glab: {
		tagline: 'Official GitLab CLI for the terminal',
		description:
			'glab is the official GitLab CLI: issues, merge requests, pipelines and releases from your terminal. Install: brew install glab or winget install glab.glab.',
		blurb:
			"glab is GitLab's official command-line client and the GitLab counterpart to GitHub's gh. It lets you open and review merge requests, follow CI/CD pipelines, and manage issues and releases from the repository you are working in. It works with gitlab.com and self-managed GitLab instances.",
	},
	onefetch: {
		tagline: 'Git repository summary in your terminal',
		description:
			'onefetch shows a neofetch-style summary of a Git repo: languages, authors, commits and lines of code. Install: brew install onefetch or winget install onefetch.',
		blurb:
			"onefetch does for a Git repository what neofetch does for a computer: run it in any repo for a one-screen summary with the language breakdown, top contributors, commit activity, size and license, next to ASCII art of the main language. It is handy for a quick look at an unfamiliar codebase and works entirely offline.",
	},
	ox: {
		tagline: 'Simple but flexible terminal text editor',
		description:
			'Ox is a simple but flexible terminal text editor in Rust, for anything from prose to code, on Linux, macOS and Windows. Install: brew install ox.',
		blurb:
			"Ox sits between nano and Vim: it is lightweight and approachable out of the box, but it is configured and extended through Lua plugins when you want more. It is a good fit if you want a modern terminal editor without learning modal editing, and a smaller footprint than Neovim or Helix.",
	},
	dust: {
		tagline: 'A more intuitive du for disk usage, in Rust',
		description:
			'dust is a more intuitive du: see what is using disk space as a sorted tree with bars. Install: brew install dust, scoop install dust or cargo install du-dust.',
		blurb:
			"dust is the quickest way to see what is taking up disk space without learning du's flags. One command prints a sorted tree of the biggest directories, with bars showing each one's share. Unlike interactive tools such as gdu or ncdu, it prints once and exits, which makes it ideal in scripts and over SSH.",
	},
	glow: {
		tagline: 'Render Markdown in the terminal',
		description:
			'Glow renders Markdown in the terminal: read READMEs and notes, or browse docs in a TUI. Install: brew install glow or winget install charmbracelet.glow.',
		blurb:
			"Glow, from Charm, renders Markdown with styling in the terminal, so READMEs, changelogs and notes read like documents instead of raw text. Use it as a one-shot pager (glow README.md) or as a TUI that finds and browses every Markdown file in a project; mdcat and frogmouth are close alternatives.",
	},
};
