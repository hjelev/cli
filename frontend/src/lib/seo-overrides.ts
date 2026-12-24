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

	himalaya: {
		tagline: 'Email CLI for IMAP, SMTP and JMAP',
		description:
			'Himalaya is a fast command-line email client in Rust: read, send and organize mail over IMAP, SMTP and JMAP. Install: brew install himalaya.',
	},
	herdr: {
		tagline: 'Run and monitor AI coding agents in one terminal',
		description:
			'herdr is a terminal multiplexer for AI coding agents: see which are blocked, working or done, and reattach over SSH. Install: brew install herdr.',
	},
	tidemail: {
		tagline: 'Keyboard-first terminal email client (TUI)',
		description:
			'TideMail is a three-pane TUI email client in Go with Vim motions, inline images and multiple IMAP accounts. Install: yay -S tidemail-bin or use go install.',
	},
	bencher: {
		tagline: 'Continuous benchmarking for CI',
		description:
			'Bencher tracks benchmarks over time and catches performance regressions in CI, failing pull requests that slow your code. CLI for Linux, macOS and Windows.',
	},
	termide: {
		tagline: 'Terminal IDE with LSP, file manager and git',
		description:
			'termide is a terminal IDE in one static Rust binary: LSP editor, file manager, git and database viewer. Install: brew install termide/termide/termide.',
	},
	// Popular tools whose listing has only a short description: blurb only, the
	// generated title and meta description already read well.
	fzf: {
		blurb:
			"fzf is the building block behind many other terminal tools: it takes any list on standard input, lets you narrow it by typing a few letters, and prints what you chose. Most people start with its shell key bindings for history and files. television offers more ready-made searches, but fzf is easier to plug into your own scripts.",
	},
	lazygit: {
		blurb:
			"lazygit is the usual first recommendation for a terminal Git client. It keeps files, branches, commits and stashes on one screen, and makes fiddly jobs such as staging single lines or reordering commits a matter of a few keys. Try gitui if speed on very large repositories matters more, or tig if you mostly read history.",
	},
	ripgrep: {
		blurb:
			"ripgrep is the default choice for searching a codebase. It searches folders recursively, skips binary files and anything listed in .gitignore, and is usually much faster than grep. Keep grep for portable scripts, since ripgrep is not installed everywhere, and look at ripgrep-all if you need to search inside PDFs or archives.",
	},
	bat: {
		blurb:
			"bat replaces cat for reading files: it adds syntax highlighting, line numbers and markers for lines changed in Git, and opens long files in a pager. When its output is piped to another command it behaves like plain cat, so it is safe to alias. It also makes a good preview window for fzf.",
	},
	zoxide: {
		blurb:
			"zoxide learns which directories you visit and lets you jump back with part of the name, so “z proj” can take the place of a long cd command. It needs a few days of use before it feels natural, because it ranks folders by how often and how recently you went there. It works with all the major shells.",
	},
	eza: {
		blurb:
			"eza is the maintained successor to exa, which is no longer developed. It adds colors, icons, a Git status column and a tree view to directory listings. The options are close to those of ls but not identical, so use it interactively and leave ls in scripts. lsd is the closest alternative.",
	},
	neovim: {
		blurb:
			"Neovim keeps Vim's editing model and modernizes what surrounds it: a built-in language server client, Lua for configuration and a large plugin ecosystem. It rewards people who enjoy shaping their own editor. If you want similar features without assembling a configuration, Helix works out of the box.",
	},
	vim: {
		blurb:
			"Vim is worth knowing even if it is not your main editor, because it or its ancestor vi is present on almost every Unix-like server. Its modal editing takes practice but makes changes to text very quick. Neovim is the more active home for modern plugins, while Vim remains the conservative, widely available option.",
	},
	helix: {
		blurb:
			"Helix is a modal editor for people who want modern features without building a configuration. Language server support, syntax trees and multiple cursors are included. It selects text first and then acts on it, the reverse of Vim, so experienced Vim users have some relearning to do.",
	},
	tmux: {
		blurb:
			"tmux keeps terminal sessions running after you disconnect, which makes it essential for work on remote servers. It also splits one window into panes and tabs. It is on nearly every system's package list, but its default keys are hard to discover. Zellij is friendlier for beginners, and psmux covers Windows.",
	},
	zellij: {
		blurb:
			"Zellij does the same job as tmux but shows its key bindings on screen, so you can be productive without reading a manual. Layouts can be saved as files, and panes can float above others. tmux is still the safer choice on servers you do not control, because it is far more widely installed.",
	},
	yazi: {
		blurb:
			"Yazi is a strong first choice among terminal file managers: it stays responsive in huge folders because file operations run in the background, and it previews images in supported terminals. It has a plugin system in Lua. ranger offers a similar column layout and is more established, while nnn is much smaller.",
	},
	jq: {
		blurb:
			"jq is the standard tool for reading and reshaping JSON in shell scripts, and most examples you find online use it. Its filter language takes a while to learn. jnv helps by showing results as you type a filter, and fx or jless are better when you only want to look around a file.",
	},
	k9s: {
		blurb:
			"k9s turns everyday kubectl work into a live, keyboard-driven view: move between resources, read logs, open a shell in a pod or restart a deployment without typing long commands. It uses your existing kubeconfig, so it can do whatever your account can do. Take care on production clusters, or start it in read-only mode.",
	},
	delta: {
		blurb:
			"delta improves the output of git diff, git show and git blame without changing how you use Git. After a few lines in your Git configuration, diffs gain syntax highlighting, word-level changes and an optional side-by-side view. Choose difftastic instead if you want changes compared by code structure, not by line.",
	},
	atuin: {
		blurb:
			"Atuin replaces Ctrl+R with a searchable database of every command, including where you ran it, how long it took and whether it failed. Syncing between machines is optional and end-to-end encrypted, and you can host the server yourself. If you only want fuzzy search over existing history, fzf is simpler.",
	},
	lazydocker: {
		blurb:
			"lazydocker puts containers, images, volumes, logs and resource use on one screen, so you can restart a service or follow its logs without remembering docker commands. It understands Docker Compose projects as well. It comes from the author of lazygit and feels similar. Use dtop if you need to watch several hosts.",
	},
	dive: {
		blurb:
			"dive shows what each layer of a Docker image adds, changes or removes, and estimates how much space is wasted. That makes it the quickest way to find out why an image is larger than expected. It can also run in CI and fail a build when an image falls below an efficiency threshold you set.",
	},
	gh: {
		tagline: 'Official GitHub CLI: install and commands',
		description:
			'gh is the official GitHub CLI for pull requests, issues, Actions and releases. Install: brew install gh, winget install GitHub.cli or sudo apt install gh.',
		blurb:
			"gh is GitHub's official command-line client. Use it to create and review pull requests, follow Actions runs and manage releases without switching to a browser, or call the GitHub API from scripts. It complements git instead of replacing it. glab is the equivalent for GitLab, and gh-dash adds a dashboard on top.",
	},
	act: {
		blurb:
			"act runs GitHub Actions workflows on your own machine in Docker, so you can fix a workflow without pushing a commit for every attempt. Its images are not identical to GitHub's hosted runners, so some jobs behave differently or do not work. Treat it as a fast first check, not a full replacement for CI.",
	},
	tldr: {
		blurb:
			"tldr pages answer “how do I use this again?” with a handful of practical examples, where a man page lists every option. They are written by a community and cover thousands of commands. Several clients can display them: tealdeer is a fast one. Go back to the man page when you need the exact details.",
	},
	rclone: {
		blurb:
			"rclone copies and syncs files with dozens of cloud storage services using commands that feel like rsync. It can also encrypt files before upload and mount remote storage as a folder. Be careful with sync, which deletes files at the destination: try --dry-run first. For versioned backups, use restic.",
	},
	mpv: {
		blurb:
			"mpv plays almost any audio or video file from the command line, with a minimal window and keyboard controls. It suits people who find full media players cluttered, and it can be extended with scripts. With yt-dlp installed it can also play videos directly from many websites.",
	},
	hyperfine: {
		blurb:
			"hyperfine is the easy way to answer “is this command really faster?”. It runs each command many times, handles warm-up runs, reports the average and spread, and compares the results. Use it for whole commands. For individual functions inside a program, a benchmarking library in that language is a better fit.",
	},
	fnm: {
		blurb:
			"fnm switches between Node.js versions and can do so automatically when you enter a project with an .nvmrc or .node-version file. It is a single binary that starts much faster than nvm and also works on Windows. If you manage other languages as well, mise can handle them all in one tool.",
	},
	difftastic: {
		blurb:
			"difftastic compares code by its structure instead of line by line, so reformatting or wrapping a block does not hide the real change. That is most useful when reviewing refactoring. Its output is for people to read and cannot be applied as a patch, so keep normal diffs for that, or use delta to style them.",
	},
	fastfetch: {
		blurb:
			"fastfetch is the natural replacement for neofetch, whose development has ended. It prints your system details beside a logo, runs noticeably faster and supports Linux, macOS, Windows and BSD. The layout is set in a JSON file. Use onefetch if you want the same kind of summary for a Git repository.",
	},
	gum: {
		blurb:
			"gum adds prompts, menus, spinners and styled text to shell scripts without writing a separate program. Each feature is a small command that prints the user's answer, so it fits into ordinary scripts. The catch is that everyone running the script needs gum installed, so it suits personal and team tools best.",
	},
	gitui: {
		blurb:
			"gitui is a fast Git interface written in Rust that stays responsive in very large repositories. It covers staging, committing, stashing, branches and logs, with the available keys always shown at the bottom. lazygit offers more, especially for interactive rebasing, so choose gitui when speed is the priority.",
	},
	chezmoi: {
		blurb:
			"chezmoi keeps your configuration files in a Git repository and applies them to each machine. Templates handle differences between, say, a work laptop and a home server, and secrets can come from a password manager. If all your machines are identical, a plain Git repository with symlinks may be enough.",
	},
	vhs: {
		blurb:
			"VHS records terminal demos from a script: you write the commands and pauses in a .tape file, and it produces a GIF or video. Because the recording is a text file, you can regenerate it whenever your tool changes. asciinema is better for capturing a live session that viewers can copy text from.",
	},
	fx: {
		blurb:
			"fx opens JSON in an interactive viewer where you can fold sections, search and move around with the keyboard or mouse. It can also transform data with ordinary JavaScript, which is easier than jq if you already know the language. jq remains the better choice for scripts that run on other people's machines.",
	},
	'spotify-tui': {
		blurb:
			"spotify-tui was one of the first popular Spotify clients for the terminal, but it has not been updated since 2024 and should not be a first choice today. It controls playback on another Spotify device instead of playing music itself. spotify-player and ncspot are maintained alternatives that can stream directly.",
	},
	asciinema: {
		blurb:
			"asciinema records a terminal session as text instead of video, so recordings are small, stay sharp at any size and let viewers copy commands from them. You can share them on asciinema.org or host them yourself. Choose VHS if you need a GIF for a README or a demo you can regenerate from a script.",
	},
	navi: {
		blurb:
			"navi is a cheatsheet you can run: search for a task, fill in the arguments from suggested values, and it executes the command or places it on your prompt. You can write your own sheets or import shared ones. tldr is quicker for simply reading an example, and pet is lighter for saving your own commands.",
	},
	ranger: {
		blurb:
			"ranger popularized the three-column layout that newer file managers such as Yazi, lf and Joshuto build on. It uses Vim keys, previews files and is easy to extend in Python. It can feel slow in very large folders, which is the main reason to consider Yazi, but it is stable and widely packaged.",
	},
	ffuf: {
		blurb:
			"ffuf finds hidden pages, folders, parameters and virtual hosts on a web server by trying entries from a wordlist at high speed. Good results depend on choosing a suitable wordlist and filtering out standard responses by size or status. Only run it against systems you own or have permission to test.",
	},
	lsd: {
		blurb:
			"lsd is an ls replacement with colors, file-type icons and a tree view. The icons need a Nerd Font in your terminal. It stays closer to the familiar ls layout, while eza offers more columns and options, so the choice between them is mostly a matter of taste.",
	},
	duf: {
		blurb:
			"duf replaces df: it lists your disks and mounts in a readable table with usage bars, grouped by type. It tells you how full a disk is, not what is filling it. For that, follow up with dust for a quick summary or gdu to browse and delete.",
	},
	tokei: {
		blurb:
			"tokei counts lines of code, comments and blanks by language, and finishes in moments even on large projects. It is a good choice for a quick overview. scc is similarly fast and adds complexity estimates, while cloc is slower but supports more specialized comparisons, such as counting the difference between versions.",
	},
	edit: {
		tagline: 'Microsoft’s simple terminal text editor',
		description:
			'Edit is Microsoft’s open-source terminal text editor for Windows, Linux and macOS, with mouse support. Install: winget install Microsoft.Edit.',
		blurb:
			"Edit is a small open-source editor from Microsoft that works the way people expect from Windows: menus, mouse support and shortcuts such as Ctrl+S. It is meant for quick changes to a file, not for programming. micro is just as approachable and adds plugins and broader syntax highlighting.",
	},
	pgcli: {
		blurb:
			"pgcli is psql with help: it completes table and column names as you type and highlights SQL. Many psql commands that start with a backslash work too, so switching is easy. It is an interactive client, so keep psql for scripts. harlequin offers a fuller editor, and mycli does the same job for MySQL.",
	},
	broot: {
		blurb:
			"broot shows a large directory tree in a single screen by hiding what does not fit, then filters it as you type. That makes it good for finding your way around an unfamiliar project. It can also change your shell's directory, preview files and show sizes. zoxide is faster for places you already know.",
	},
	gping: {
		blurb:
			"gping draws ping times as a live graph, which makes spikes and dropouts obvious in a way that scrolling numbers do not. You can graph several hosts together to tell a local problem from a remote one. It shows that a connection is slow but not where, so use trippy or mtr for that.",
	},
	posting: {
		blurb:
			"Posting is a full API client in the terminal, with collections, environments and scripting similar to Postman. Requests are saved as readable YAML files, so a team can keep them in Git. It suits exploring an API by hand. For automated tests in CI, Hurl is a better match, and xh is quicker for one-off calls.",
	},
	nvtop: {
		blurb:
			"nvtop shows GPU load, memory and processes in the style of htop. Unlike nvidia-smi and nvitop, it supports several vendors, including AMD and Intel, so it is the one to pick for mixed or non-NVIDIA machines. On a system with only NVIDIA cards, nvitop gives more detail and process controls.",
	},
	hexyl: {
		blurb:
			"hexyl prints a file as hexadecimal with a different color for each kind of byte, which makes text, zeros and binary data easy to tell apart. It only displays files. Use dz6 if you need to edit bytes, or fq if the file has a known format and you want its fields decoded.",
	},
	oha: {
		blurb:
			"oha sends a burst of requests to a web server and shows response times and errors live in the terminal. It is handy for a quick check of how an endpoint copes with load. It tests one address at a time, so use a scriptable tool if you need realistic user journeys. Only test servers you are responsible for.",
	},
};
