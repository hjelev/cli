// Hand-curated landing pages built on top of the tools collection:
//   /alternatives/<slug>/  — modern replacements for a classic command or app
//   /collections/<slug>/   — themed roundups that cut across categories
// Tool ids must match files in content/tools/; the build fails on an unknown
// id (see resolveGuideTools) so a deleted listing can't leave a dead card.
// Keep each list at MIN_INDEXABLE_LISTINGS (3) or more so no page is thin.

import type { CollectionEntry } from 'astro:content';
import { GUIDE_PICKS } from './guide-picks';

export interface Guide {
	slug: string;
	title: string; // page <h1>, also the base of the <title>
	intro: string; // one or two sentences shown under the heading and used as the meta description
	tools: string[];
}

export interface Alternative extends Guide {
	replaces: string; // the classic command or app, shown as `replaces` in tool pages' SEE ALSO
}

export const ALTERNATIVES: Alternative[] = [
	{
		slug: 'ls',
		replaces: 'ls',
		title: 'Modern alternatives to ls',
		intro: 'Drop-in ls replacements with colors, icons, git status, tree views and human-readable sizes.',
		tools: ['eza', 'lsd', 'lla', 'nat', 'pls', 'logo-ls', 'g', 'nls', 'lstr', 'lsix'],
	},
	{
		slug: 'tree',
		replaces: 'tree',
		title: 'Modern alternatives to tree',
		intro: 'See a directory as a tree that respects .gitignore, with icons, git status and file sizes, or browse and search it interactively.',
		tools: ['erdtree', 'lstr', 'broot', 'eza', 'lsd'],
	},
	{
		slug: 'grep',
		replaces: 'grep',
		title: 'Modern alternatives to grep',
		intro: 'Faster, friendlier ways to search text and code: recursive by default, .gitignore-aware, and some interactive.',
		tools: ['ripgrep', 'ugrep', 'igrep', 'ygrep', 'ripgrep-all'],
	},
	{
		slug: 'top',
		replaces: 'top / ps',
		title: 'Modern alternatives to top and ps',
		intro: 'Process and resource monitors with graphs, mouse support and better defaults than the stock top, friendlier process listings than ps, and deep-dive tools for eBPF programs and system calls.',
		tools: ['btop', 'htop', 'gtop', 'procs', 'ctop', 'metropolis', 'bpytop', 'bottom', 'glances', 'bpftop', 'sysdig', 'gotop', 'zenith', 's-tui', 'macmon'],
	},
	{
		slug: 'du',
		replaces: 'du / df',
		title: 'Disk usage analyzers: modern alternatives to du and df',
		intro: 'See where your disk space went: visual, sorted and fast disk usage analyzers for the terminal, from interactive TUIs like gdu to one-shot trees like dust.',
		tools: ['dust', 'gdu', 'dua-cli', 'duf', 'parallel-disk-usage', 'dutree', 'diskonaut', 'dysk', 'erdtree'],
	},
	{
		slug: 'cd',
		replaces: 'cd',
		title: 'Smarter alternatives to cd',
		intro: 'Jump to directories you use often, or navigate interactively, instead of typing full paths.',
		tools: ['zoxide', 'walk', 'broot'],
	},
	{
		slug: 'diff',
		replaces: 'diff',
		title: 'Modern alternatives to diff',
		intro: 'Syntax-highlighted, structural and side-by-side diffs for code, git and config files.',
		tools: ['delta', 'difftastic', 'diffnav', 'dyff', 'hunk', 'git-split-diffs'],
	},
	{
		slug: 'ctrl-r',
		replaces: 'Ctrl-R history search',
		title: 'Better shell history than Ctrl-R',
		intro: 'Searchable, synced and context-aware shell history to replace the default reverse search.',
		tools: ['atuin', 'mcfly', 'suvadu', 'fzf', 'flyline', 'hstr', 'hishtory'],
	},
	{
		slug: 'ping',
		replaces: 'ping / traceroute',
		title: 'Modern alternatives to ping and traceroute',
		intro: 'Network diagnostics with live latency graphs, per-hop stats and readable output.',
		tools: ['gping', 'sping', 'ttl', 'netwatch', 'trippy', 'mtr', 'nbping'],
	},
	{
		slug: 'nano',
		replaces: 'nano',
		title: 'Beginner-friendly alternatives to nano',
		intro: 'Terminal editors with familiar shortcuts (Ctrl-S, Ctrl-C), mouse support and syntax highlighting, no modal editing required.',
		tools: ['micro', 'edit', 'fresh', 'ox', 'slap', 'ttt', 'orbiton', 'cleecode', 'kibi', 'flow-control'],
	},
	{
		slug: 'vim',
		replaces: 'vim',
		title: 'Modal editors: alternatives to vim',
		intro: 'Modern modal editors for people who like the vim way of editing but want different defaults.',
		tools: ['neovim', 'helix', 'kakoune', 'amp', 'ad', 'kiwi'],
	},
	{
		slug: 'tmux',
		replaces: 'tmux',
		title: 'Alternatives to tmux, including tmux for Windows',
		intro: 'Terminal multiplexers and workspaces: split panes, persistent sessions and layouts, including psmux, a native tmux for Windows PowerShell and cmd, and tuios, a tiling window manager inside the terminal.',
		tools: ['zellij', 'byobu', 'psmux', 'tuios'],
	},
	{
		slug: 'postman',
		replaces: 'Postman',
		title: 'Terminal alternatives to Postman',
		intro: 'Build, send and save HTTP requests without leaving the terminal.',
		tools: ['posting', 'atac', 'slumber', 'noodle', 'payk'],
	},
	{
		slug: 'docker-desktop',
		replaces: 'Docker Desktop',
		title: 'Terminal alternatives to Docker Desktop',
		intro: 'Manage containers, images and logs from a TUI instead of a desktop app.',
		tools: ['lazydocker', 'dtop', 'ctop', 'dive', 'dry'],
	},
	{
		slug: 'excel',
		replaces: 'Excel',
		title: 'TUI CSV viewers and terminal alternatives to Excel',
		intro: 'TUI spreadsheets and CSV viewers: open, sort, filter and query CSV, TSV and XLSX files right in the terminal.',
		tools: ['visidata', 'sc-im', 'tabiew', 'csvlens', 'sheets', 'xleak'],
	},
	{
		slug: 'spotify',
		replaces: 'Spotify app',
		title: 'Spotify clients for the terminal',
		intro: 'Control and stream Spotify from a lightweight terminal UI.',
		tools: ['spotify-player', 'spotify-tui', 'spotatui', 'myx', 'ncspot', 'waxon', 'smolify'],
	},
	{
		slug: 'obsidian',
		replaces: 'Obsidian',
		title: 'Terminal alternatives to Obsidian',
		intro: 'Markdown note-taking, knowledge bases and cheatsheet stores that live in the terminal.',
		tools: ['emeraldian', 'ekphos', 'shoin', 'tsuzuri', 'lazymark', 'nb', 'basalt', 'kb'],
	},
	{
		slug: 'neofetch',
		replaces: 'neofetch',
		title: 'Maintained alternatives to neofetch',
		intro: 'neofetch is archived; these fetch tools show system and repository info at a glance, faster and still maintained.',
		tools: ['fastfetch', 'macchina', 'onefetch'],
	},
	{
		slug: 'wireshark',
		replaces: 'Wireshark',
		title: 'Wireshark TUIs: terminal alternatives to Wireshark',
		intro: 'Capture, inspect and analyze network packets, connections and HTTP(S) traffic from a TUI or the classic tcpdump instead of a desktop app — works over SSH on headless servers.',
		tools: ['termshark', 'kyanos', 'rustnet', 'mitmproxy', 'tcpdump', 'oryx'],
	},
	{
		slug: 'vscode',
		replaces: 'VS Code',
		title: 'Terminal IDEs: alternatives to VS Code',
		intro: 'Editors with file trees, tabs, LSP and mouse support that bring an IDE workflow into the terminal.',
		tools: ['termide', 'toast', 'ttt', 'croft', 'cleecode', 'fresh', 'orbiton', 'bluerig', 'mango-editor'],
	},
	{
		slug: 'thunderbird',
		replaces: 'Thunderbird / Outlook',
		title: 'Terminal email clients: alternatives to Thunderbird',
		intro: 'Read, search and send email from a fast, keyboard-driven terminal client.',
		tools: ['aerc', 'neomutt', 'himalaya', 'matcha', 'tidemail', 'tmail', 'meli', 'postal'],
	},
	{
		slug: 'tail',
		replaces: 'tail -f / less',
		title: 'Terminal log viewers: better than tail and less',
		intro: 'TUI log viewers that follow, filter and search logs from files, journald, web servers and remote hosts with highlighting, timelines and queries.',
		tools: ['lnav', 'lazyjournal', 'nerdlog', 'goaccess', 'tailspin', 'toolong', 'hl', 'gonzo', 'rhit'],
	},
	{
		slug: 'curl',
		replaces: 'curl / HTTPie',
		title: 'Modern alternatives to curl and HTTPie',
		intro: 'Send HTTP requests with readable syntax, colored output and sensible defaults, write request suites as plain text, inspect and edit responses interactively, or see where a request spends its time.',
		tools: ['xh', 'hurl', 'wuzz', 'curlie', 'httpstat'],
	},
	{
		slug: 'cat',
		replaces: 'cat / less',
		title: 'Modern alternatives to cat and less',
		intro: 'Syntax highlighting, line numbers, git markers and Markdown rendering for cat, plus zero-config pagers to replace less, including two for tabular data.',
		tools: ['bat', 'moor', 'nothing-less', 'mdcat', 'mcat', 'pspg'],
	},
	{
		slug: 'hexdump',
		replaces: 'hexdump / xxd',
		title: 'Modern alternatives to hexdump and xxd',
		intro: 'Colored hex viewers, a vim-style hex editor and a jq-like query language for binary formats.',
		tools: ['hexyl', 'dz6', 'fq'],
	},
	{
		slug: 'make',
		replaces: 'make',
		title: 'Modern alternatives to make',
		intro: 'Command runners and task runners with readable recipes, no tab-sensitivity, per-project tool versions and remote execution.',
		tools: ['just', 'mise', 'sake'],
	},
	{
		slug: 'nmap',
		replaces: 'nmap',
		title: 'Modern alternatives to nmap',
		intro: 'Fast port scanners and interactive LAN discovery TUIs that find hosts, open ports and services on your network.',
		tools: ['rustscan', 'yscan', 'whosthere', 'shoal'],
	},
	{
		slug: 'man',
		replaces: 'man pages',
		title: 'Cheatsheets: faster alternatives to man pages',
		intro: 'Community examples and interactive cheatsheets that show the command you need instead of the full manual.',
		tools: ['tldr', 'tealdeer', 'navi', 'pet', 'hoard'],
	},
	{
		slug: 'dbeaver',
		replaces: 'DBeaver / pgAdmin',
		title: 'Terminal database clients: alternatives to DBeaver and pgAdmin',
		intro: 'SQL IDEs and database CLIs with autocompletion, syntax highlighting and result browsing for PostgreSQL, MySQL, SQLite, Redis and more.',
		tools: ['harlequin', 'pgcli', 'mycli', 'sqlmux', 'lazysql', 'rainfrog', 'gobang', 'dblab', 'sqlit', 'iredis', 'sq', 'squix'],
	},
	{
		slug: 'lens',
		replaces: 'Lens',
		title: 'Kubernetes TUIs: terminal alternatives to Lens',
		intro: 'Browse clusters, tail pod logs, exec into containers and port-forward from a keyboard-driven TUI instead of a desktop Kubernetes IDE.',
		tools: ['k9s', 'kdash', 'k10s', 'sofka'],
	},
	{
		slug: 'jq',
		replaces: 'jq',
		title: 'Interactive alternatives to jq',
		intro: 'Explore JSON interactively, build jq filters with live previews, or turn the output of everyday commands into JSON — for when a one-shot jq expression is not enough.',
		tools: ['fx', 'jless', 'jnv', 'jid', 'jc', 'qo', 'jaq', 'yq', 'jqp'],
	},
	{
		slug: 'find',
		replaces: 'find / locate',
		title: 'Modern alternatives to find',
		intro: 'Find files by name with simple syntax, smart defaults and .gitignore awareness, query them with SQL-like expressions, or pick them interactively with a fuzzy finder.',
		tools: ['fd', 'fzf', 'television', 'broot', 'fselect'],
	},
	{
		slug: 'sed',
		replaces: 'sed / awk',
		title: 'Modern alternatives to sed and awk',
		intro: 'Find and replace with familiar regex syntax, preview replacements across a whole project, and process CSV and JSON records without awk one-liners.',
		tools: ['sd', 'scooter', 'miller', 'xan'],
	},
	{
		slug: 'dig',
		replaces: 'dig / nslookup',
		title: 'Modern alternatives to dig and nslookup',
		intro: 'Readable, colored DNS lookups with DNS-over-HTTPS support, propagation checks against resolvers around the world, and guided network troubleshooting.',
		tools: ['doggo', 'dog', 'dnsglobe', 'network-doctor'],
	},
	{
		slug: 'netstat',
		replaces: 'netstat / ss / lsof -i',
		title: 'Modern alternatives to netstat, ss and lsof -i',
		intro: 'See open ports and live connections with the process behind each one, in an interactive TUI instead of a wall of netstat output.',
		tools: ['rustnet', 'lsoff', 'portop', 'bandwhich', 'nethogs', 'snitch'],
	},
	{
		slug: 'iftop',
		replaces: 'iftop / nload',
		title: 'Bandwidth monitors: alternatives to iftop and nload',
		intro: 'Watch network throughput live, per interface, per connection or per process, with graphs and sparklines.',
		tools: ['bandwhich', 'bmon', 'flow', 'netop', 'slurm', 'nethogs'],
	},
	{
		slug: 'nvidia-smi',
		replaces: 'nvidia-smi',
		title: 'GPU monitors: interactive alternatives to nvidia-smi',
		intro: 'htop-style GPU monitors with per-process usage, memory and history for NVIDIA, AMD, Intel and Apple GPUs.',
		tools: ['nvitop', 'nvtop', 'btop'],
	},
	{
		slug: 'cleanmymac',
		replaces: 'CleanMyMac / DaisyDisk',
		title: 'Terminal alternatives to CleanMyMac and DaisyDisk',
		intro: 'Find what is eating your disk and clean it up from the terminal: free system cleaners, duplicate-file finders, a cleaner for build artifacts, and interactive disk usage analyzers that can delete as you browse.',
		tools: ['mole', 'dua-cli', 'gdu', 'dust', 'fclones', 'kondo', 'rmlint'],
	},
	{
		slug: 'github-desktop',
		replaces: 'GitHub Desktop / GitKraken',
		title: 'Terminal alternatives to GitHub Desktop and GitKraken',
		intro: 'Stage hunks, commit, branch, rebase and review pull requests from a fast keyboard-driven TUI instead of a desktop git GUI.',
		tools: ['lazygit', 'gitui', 'gitu', 'tig', 'gh-dash'],
	},
	{
		slug: 'slack',
		replaces: 'Slack / WhatsApp / Element',
		title: 'Terminal chat clients: alternatives to Slack, WhatsApp and Element',
		intro: 'Chat on Slack, Matrix, WhatsApp, Telegram, IRC and more from a keyboard-driven terminal client, or host your own chat room over SSH.',
		tools: ['slack-term', 'tuimessenger', 'iamb', 'weechat', 'irssi', 'devzat', 'rtg'],
	},
	{
		slug: 'word',
		replaces: 'Microsoft Word',
		title: 'Terminal alternatives to Microsoft Word',
		intro: 'Write in a distraction-free terminal word processor, view and search .docx files, and convert Markdown into Word documents and PDFs.',
		tools: ['wordgrinder', 'doxx', 'pandoc', 'rayomd'],
	},
	{
		slug: 'powerpoint',
		replaces: 'PowerPoint / Keynote',
		title: 'Terminal alternatives to PowerPoint and Keynote',
		intro: 'Write slides in Markdown and present them right in the terminal, or convert them into a slide deck.',
		tools: ['presenterm', 'slides', 'pandoc', 'mdp', 'patat'],
	},
	{
		slug: 'wetransfer',
		replaces: 'WeTransfer / scp',
		title: 'Send files from the terminal: alternatives to WeTransfer and scp',
		intro: 'Send files and folders between computers with end-to-end encryption, share encrypted links, paste code snippets over SSH, mount a remote folder, browse SFTP/S3 servers in a TUI, or sync incrementally with rsync.',
		tools: ['croc', 'ffsend', 'snips-sh', 'sshfs', 'termscp', 'rsync'],
	},
	{
		slug: 'fzf',
		replaces: 'fzf',
		title: 'Fuzzy finders: alternatives to fzf',
		intro: 'Interactive pickers for files, text, git objects and anything you can pipe in, from minimal filters to Telescope-style TUIs.',
		tools: ['television', 'peco', 'igrep', 'navi'],
	},
	{
		slug: 'chatgpt',
		replaces: 'ChatGPT',
		title: 'Terminal alternatives to ChatGPT',
		intro: 'Chat with GPT, Claude, Llama and other models from the terminal, using a hosted provider or one running on your own machine.',
		tools: ['aichat', 'elia', 'oterm', 'tgpt'],
	},
	{
		slug: 'google-calendar',
		replaces: 'Google Calendar',
		title: 'Terminal calendars: alternatives to Google Calendar',
		intro: 'See your schedule, add events and keep todos in a terminal calendar that stores your data locally and works with standard iCalendar files.',
		tools: ['calcure', 'chroncal', 'khal'],
	},
	{
		slug: 'total-commander',
		replaces: 'Total Commander / Norton Commander',
		title: 'Two-panel file managers: alternatives to Total Commander',
		intro: 'Orthodox file managers for the terminal: two panels side by side for copying and moving files, in the tradition of Norton Commander.',
		tools: ['mc', 'mcommander', 'far2l', 'vifm', 'rc', 'borg-commander'],
	},
];

export const COLLECTIONS: Guide[] = [
	{
		slug: 'modern-unix',
		title: 'Modern Unix: better versions of classic commands',
		intro: 'Faster, friendlier rewrites of the commands you type every day, from cat and ls to grep, du, ps and cd.',
		tools: ['bat', 'eza', 'ripgrep', 'zoxide', 'dust', 'duf', 'procs', 'delta', 'btop', 'hyperfine', 'tldr', 'fzf', 'tokei', 'sping', 'doggo', 'mcfly', 'jq', 'fd', 'sd', 'xh', 'gping', 'hexyl'],
	},
	{
		slug: 'tui-git-clients',
		title: 'TUI git clients',
		intro: 'Stage, commit, branch and browse history from a terminal UI instead of a GUI, plus jjui for Jujutsu (jj) users.',
		tools: ['lazygit', 'gitui', 'gitu', 'grv', 'gitwig', 'jjui', 'forgit', 'tig', 'serie', 'levi', 'prettygit'],
	},
	{
		slug: 'ai-coding-agents',
		title: 'AI coding agents for the terminal',
		intro: 'Coding agents that run in your terminal: they read your repository, plan changes, edit files and run commands with the model of your choice.',
		tools: ['opencode', 'codex', 'crush', 'claude-code', 'aider', 'mistral-vibe', 'open-max'],
	},
	{
		slug: 'ai-agent-tooling',
		title: 'Tools for working with AI coding agents',
		intro: 'Run several coding agents side by side or in a loop, monitor their sessions, manage skills and tasks, review their diffs, and give them fast code search and clean web pages.',
		tools: ['herdr', 'bosun', 'lazyskills', 'yylo', 'abtop', 'hunk', 'agent-qa', 'ygrep', 'ycrawl', 'suvadu', 'backlog-md', 'levi', 'ralph-tui', 'emisar-mcp', 'tuios'],
	},
	{
		slug: 'kubernetes-tuis',
		title: 'Kubernetes and container TUIs',
		intro: 'Browse clusters, tail logs, exec into containers, watch Docker hosts and inspect image layers without a web console or a desktop app.',
		tools: ['k9s', 'kdash', 'sofka', 'k10s', 'lazydocker', 'dtop', 'ctop', 'dive', 'dry'],
	},
	{
		slug: 'aws-cloud-tools',
		title: 'AWS and cloud storage tools for the terminal',
		intro: 'Browse AWS and GCP resources in a TUI, sign in to the AWS CLI with Microsoft Entra ID, sync files with cloud storage and find misconfigured S3 buckets.',
		tools: ['taws', 'cloudlens', 'az2aws', 's3scanner', 'rclone'],
	},
	{
		slug: 'terminal-music-players',
		title: 'Terminal music players',
		intro: 'Local, streaming and radio players with album art, visualizers and keyboard control.',
		tools: ['kew', 'cliamp', 'musikcube', 'rmpc', 'termusic', 'spotify-player', 'spotatui', 'noctavox', 'mocp', 'gtm', 'aethertune', 'lyrtui', 'myx', 'spotify-tui', 'cmus', 'ncspot', 'waxon', 'smolify', 'spottytui'],
	},
	{
		slug: 'json-tools',
		title: 'JSON tools for the terminal',
		intro: 'Process, explore and diff JSON and YAML: jq and interactive viewers, filter builders with live previews, converters from command output, and query tools for binary formats.',
		tools: ['jq', 'fx', 'jless', 'jnv', 'jid', 'jc', 'qo', 'dyff', 'fq', 'hl', 'jaq', 'yq', 'jqp'],
	},
	{
		slug: 'csv-spreadsheet-tools',
		title: 'CSV and spreadsheet tools for the terminal',
		intro: 'View, sort, filter, query and edit CSV, TSV and Excel files: TUI spreadsheets, fast CSV processors and SQL over plain-text tables.',
		tools: ['visidata', 'csvlens', 'tabiew', 'xan', 'miller', 'sc-im', 'sheets', 'xleak', 'nothing-less', 'tennis', 'textql', 'qo', 'qsv', 'octosql', 'pspg', 'sq'],
	},
	{
		slug: 'network-monitoring',
		title: 'Network monitoring in the terminal',
		intro: 'Watch bandwidth, connections, ports and latency live, per interface or per process.',
		tools: ['rustnet', 'netwatch', 'bmon', 'termshark', 'flow', 'portop', 'netop', 'slurm', 'ttl', 'sping', 'yscan', 'shoal', 'lsoff', 'trippy', 'kyanos', 'whosthere', 'bandwhich', 'nethogs', 'oryx'],
	},
	{
		slug: 'ssh-tools',
		title: 'SSH tools and connection managers',
		intro: 'Manage SSH hosts, mount remote filesystems, transfer files and run commands across servers.',
		tools: ['sshs', 'dssh', 'ctty', 'sshfs', 'sake', 'snips-sh', 'lazyssh', 'termscp'],
	},
	{
		slug: 'markdown-tools',
		title: 'Markdown tools for the terminal',
		intro: 'Render, write, present and convert Markdown without leaving the shell.',
		tools: ['glow', 'slides', 'ekphos', 'emeraldian', 'shoin', 'tsuzuri', 'lazymark', 'rayomd', 'nb', 'frogmouth', 'leaf', 'mdcat', 'mcat', 'treemd', 'basalt', 'pandoc', 'presenterm', 'mdp', 'mq', 'patat'],
	},
	{
		slug: 'terminal-eye-candy',
		title: 'Terminal eye candy',
		intro: 'Weather, world maps, Matrix rain, text effects, animated monitors and cinematic git replays: tools that make the terminal fun to look at.',
		tools: ['weathr', 'mapscii', 'terrascope', 'ditto', 'gitlogue', 'metropolis', 'fastfetch', 'linecast', 'rust-stakeholder', 'astroterm', 'durdraw', 'cava', 'cmatrix', 'sl', 'terminaltexteffects', 'ttymap'],
	},
	{
		slug: 'linux-desktop-tuis',
		title: 'TUIs for the Linux desktop',
		intro: 'Manage Wi-Fi, audio, USB devices, fonts and screen zoom on a Linux desktop, write disk images to USB sticks, and find out why it crashed.',
		tools: ['impala', 'wlctl', 'wiremix', 'usbtree', 'fnt', 'miru', 'whyd', 'gowall', 'bluetui', 'kmon', 'caligula'],
	},
	{
		slug: 'self-hosting-homelab',
		title: 'Self-hosting and homelab tools',
		intro: 'Deploy to your own servers, expose services, watch containers, logs and AdGuard Home, and sync storage from the terminal.',
		tools: ['sidekick', 'ytunnel', 'lazydocker', 'dtop', 'nerdlog', 'rclone', 'cliflux', 'lyrtui', 'process-compose', 'glances', 'restic', 'kudu', 'zrok', 'gobackup', 'adguardian-term'],
	},
	{
		slug: 'personal-organizers',
		title: 'Personal organizers for the terminal',
		intro: 'Calendars, todo lists, time tracking, budgets, journals, bookmarks and notes that stay out of the way, plus a CLI for Google Workspace.',
		tools: ['chroncal', 'tuxedo', 'zeit', 'countdown', 'bagels', 'lazymark', 'nb', 'wtf', 'jrnl', 'buku', 'gws-cli', 'dooit', 'khal', 'calcure'],
	},
	{
		slug: 'github-gitlab-cli',
		title: 'GitHub, GitLab and Jira from the terminal',
		intro: 'Work with pull requests, issues and repositories on GitHub and GitLab, or Jira tickets, without opening a browser, and run or audit GitHub Actions workflows locally.',
		tools: ['gh', 'glab', 'gh-enhance', 'ghgrab', 'drydock', 'act', 'zizmor', 'gh-dash', 'ephact', 'wrkflw', 'jira-cli'],
	},
	{
		slug: 'terminal-text-editors',
		title: 'Terminal text editors',
		intro: 'Every text editor in the index that runs in a terminal: modal editors like vim and helix, nano-style editors like micro, and full TUI IDEs like croft and fresh.',
		tools: ['neovim', 'vim', 'helix', 'micro', 'edit', 'emacs', 'kakoune', 'fresh', 'ox', 'croft', 'kibi', 'amp', 'orbiton', 'slap', 'ttt', 'cleecode', 'termide', 'toast', 'kiwi', 'ad', 'flow-control', 'bluerig', 'mango-editor'],
	},
	{
		slug: 'terminal-file-managers',
		title: 'Terminal file managers',
		intro: 'Browse, preview, copy and move files from a TUI: Miller-column managers like yazi and ranger, minimal ones like nnn and lf, and dual-pane commanders like Midnight Commander and far2l.',
		tools: ['yazi', 'ranger', 'nnn', 'lf', 'superfile', 'joshuto', 'broot', 'xplr', 'vifm', 'mc', 'far2l', 'felix', 'elio', 'tfm', 'borg-commander', 'ytreenova', 'sb', 'rc', 'forge-tui', 'mcommander'],
	},
	{
		slug: 'code-analysis',
		title: 'Code analysis and benchmarking tools',
		intro: 'Lint shell scripts and CI workflows, search and rewrite code by syntax, compare changes structurally, count lines of code, see who owns which files, check for broken links, watch Rust builds, benchmark commands and load-test HTTP endpoints.',
		tools: ['shellcheck', 'ast-grep', 'zizmor', 'difftastic', 'scc', 'tokei', 'cloc', 'git-who', 'hyperfine', 'bencher', 'oha', 'bacon', 'lychee'],
	},
	{
		slug: 'windows-cli-tools',
		title: 'CLI and TUI tools for Windows',
		intro: 'Terminal tools that run natively on Windows and install with winget, scoop or choco — for PowerShell, Windows Terminal and cmd, no WSL needed.',
		tools: ['psmux', 'cloc', 'dust', 'bat', 'fzf', 'ripgrep', 'zoxide', 'eza', 'delta', 'micro', 'edit', 'helix', 'glow', 'lazygit', 'gh', 'glab', 'jjui', 'onefetch', 'yazi', 'superfile', 'mpv', 'csvlens', 'hyperfine', 'fastfetch', 'k9s', 'lazydocker', 'fd', 'bottom', 'yt-dlp', 'pandoc', 'shellcheck', 'scc', 'kiwi', 'xh'],
	},
	{
		slug: 'terminal-games',
		title: 'Terminal games',
		intro: 'Tetris, chess, a Game Boy emulator, typing tests and arcade classics you can play in any terminal, even over SSH.',
		tools: ['ascii-patrol', 'chess-tui', 'terminal-gameboy', 'tetrigo', 'tetris', 'tetro-tui', 'typepper'],
	},
	{
		slug: 'security-tools',
		title: 'Security and pentesting tools for the terminal',
		intro: 'Encrypt files, manage passwords and GPG keys, scan ports, fuzz web apps, intercept HTTPS traffic, crack hashes, reverse-engineer binaries, recover deleted files and ask data brokers to delete your data.',
		tools: ['age', 'gopass', 'gpg-tui', 'hashcat', 'ffuf', 'mitmproxy', 'radare2', 'sherlock', 'rustscan', 'zizmor', 'recoverpy', 'rizin', 'cariddi', 's3scanner', 'f-ck-data-brokers'],
	},
	{
		slug: 'shell-power-ups',
		title: 'Shell power-ups',
		intro: 'Upgrade your everyday shell: synced history, fuzzy finding, IDE-style completion, command snippets, dotfile management, multiplexing, a queue for long-running jobs and an undo for the last command.',
		tools: ['tmux', 'zellij', 'atuin', 'fzf', 'zoxide', 'gum', 'chezmoi', 'inshellisense', 'hoard', 'pet', 'nap', 'navi', 'undo', 'flyline', 'ghostty-config', 'pueue', 'television', 'tuios', 'clipboard', 'viddy', 'hstr'],
	},
	{
		slug: 'terminal-recording',
		title: 'Terminal recording and code screenshots',
		intro: 'Record terminal sessions, script reproducible demo GIFs, encode high-quality GIFs and turn code or command output into shareable images.',
		tools: ['asciinema', 'vhs', 'freeze', 'silicon', 'gitlogue', 'gifski', 'carbon-now-cli'],
	},
	{
		slug: 'local-llms',
		title: 'Local LLMs and AI chat in the terminal',
		intro: 'Run open models on your own hardware, find which ones fit your GPU, and chat with any LLM provider from the shell.',
		tools: ['ollama', 'llmfit', 'aichat', 'openclaw', 'tgpt', 'elia', 'oterm'],
	},
	{
		slug: 'backup-sync',
		title: 'Backup, sync and file transfer',
		intro: 'Back up to any storage, sync with cloud drives, send files between machines, mount remote and archive filesystems, keep dotfiles in sync, and recover deleted files.',
		tools: ['restic', 'rclone', 'croc', 'ffsend', 'chezmoi', 'sshfs', 'archivemount', 'recoverpy', 'rsync', 'gobackup', 'termscp'],
	},
	{
		slug: 'dev-environment',
		title: 'Dev environment and version managers',
		intro: 'Install language runtimes and dev tools per project, switch versions automatically, run project tasks and local services, migrate database schemas, open Jupyter notebooks, and run Linux binaries anywhere.',
		tools: ['mise', 'fnm', 'jbang', 'just', 'zerobrew', 'process-compose', 'reeve', 'goose', 'blink', 'dekit', 'euporie'],
	},
	{
		slug: 'text-wrangling',
		title: 'Find and replace and text wrangling in the terminal',
		intro: 'Search and replace across files, generate and test regular expressions, transform strings and colors, and build shell pipelines with live previews.',
		tools: ['sd', 'scooter', 'grex', 'regex-tui', 'sttr', 'rura', 'up', 'pastel', 'sauva'],
	},
	{
		slug: 'dns-network-diagnostics',
		title: 'DNS and network diagnostics',
		intro: 'Look up DNS records, check propagation worldwide, trace routes hop by hop and work out why a connection fails, step by step from interface to TLS.',
		tools: ['doggo', 'dog', 'dnsglobe', 'network-doctor', 'trippy', 'ttl', 'gping', 'sping', 'mtr', 'blip', 'httpstat', 'nbping'],
	},
	{
		slug: 'terminal-dashboards',
		title: 'Terminal dashboards',
		intro: 'Glanceable dashboards that keep running in a pane: system resources, custom command output, Prometheus metrics, AdGuard Home traffic, quick plots, stock quotes, weather and tides, and the state of all your git checkouts.',
		tools: ['wtf', 'sampler', 'glances', 'btop', 'alphai-tui', 'linecast', 'drydock', 'gtop', 'grafatui', 'youplot', 'adguardian-term'],
	},
	{
		slug: 'reading-writing',
		title: 'Reading and writing in the terminal',
		intro: 'Read e-books, PDFs, Word documents, RSS feeds and Markdown, search the web, keep a journal and bookmarks, and write in a distraction-free word processor — all in the terminal.',
		tools: ['bookokrat', 'doxx', 'wordgrinder', 'jrnl', 'buku', 'glow', 'frogmouth', 'cliflux', 'msgvault', 'newsboat', 'ddgr'],
	},
	{
		slug: 'ebpf-tools',
		title: 'eBPF-powered tools',
		intro: 'Tools built on eBPF that see into the Linux kernel: monitor running eBPF programs, inspect HTTP and database traffic without a proxy, sniff packets, and map connections to processes.',
		tools: ['bpftop', 'kyanos', 'rustnet', 'sysdig', 'oryx'],
	},
	{
		slug: 'charm-tools',
		title: 'Charm tools: glamorous CLIs from Charmbracelet',
		intro: 'Command-line tools from the Charm team: interactive shell scripts, Markdown rendering, code screenshots, scripted terminal GIFs, email from the shell and an AI coding agent.',
		tools: ['gum', 'glow', 'freeze', 'vhs', 'pop', 'crush'],
	},
	{
		slug: 'beginner-friendly',
		title: 'Beginner-friendly terminal tools',
		intro: 'Zero-config tools that make the terminal friendlier on day one: an editor with normal shortcuts, readable help pages, prettier cat and ls, smarter cd, and visual git and system monitors.',
		tools: ['micro', 'edit', 'fresh', 'tldr', 'bat', 'eza', 'zoxide', 'lazygit', 'btop', 'superfile', 'gdu'],
	},
	{
		slug: 'git-workflow',
		title: 'Git workflow helpers',
		intro: 'Speed up everyday git: generate changelogs, commit and push in one step, fuzzy-pick files and commits, see who owns the code, read better diffs, and try Jujutsu (jj) on top of a git repo.',
		tools: ['git-cliff', 'gitgo', 'forgit', 'git-who', 'delta', 'jj', 'jjui', 'levi', 'onefetch', 'drydock', 'ghq', 'tuicr', 'git-split-diffs'],
	},
	{
		slug: 'streaming-downloading',
		title: 'Watch, stream and download video from the terminal',
		intro: 'Play any video file, download from YouTube and hundreds of sites, stream anime and TV shows, and search torrents.',
		tools: ['mpv', 'yt-dlp', 'kari', 'tork', 'surge'],
	},
	{
		slug: 'hardware-embedded',
		title: 'Hardware and embedded tools',
		intro: 'Talk to serial devices with a plotter and telemetry view or a plain reconnecting TTY, inspect the USB device tree, watch CPU temperature and frequency, monitor GPUs, and emulate x86-64 Linux binaries on other systems.',
		tools: ['comchan', 'usbtree', 'nvtop', 'nvitop', 'blink', 'tio', 's-tui'],
	},
	{
		slug: 'macos-tools',
		title: 'Terminal tools for macOS',
		intro: 'Clean and optimize your Mac, monitor Apple Silicon chips, install Homebrew packages faster, manage fonts, and run a local PHP web stack, all from the terminal.',
		tools: ['mole', 'zerobrew', 'fnt', 'moji', 'reeve', 'fastfetch', 'macmon'],
	},
	{
		slug: 'http-debugging-load-testing',
		title: 'HTTP debugging and load testing',
		intro: 'Intercept and replay HTTP(S) and TCP traffic, mock a server and craft its responses, break a request into DNS, TLS and transfer timings, and hammer an endpoint with load while watching latency live.',
		tools: ['mitmproxy', 'httplab', 'tproxy', 'httpstat', 'wuzz', 'hurl', 'oha', 'ali'],
	},
	{
		slug: 'reverse-engineering',
		title: 'Reverse engineering and binary analysis',
		intro: 'Disassemble, debug and patch executables, inspect ELF headers, sections and strings, and read or query raw binary data with hex viewers and editors.',
		tools: ['radare2', 'rizin', 'binsider', 'hexyl', 'dz6', 'fq'],
	},
	{
		slug: 'money-markets',
		title: 'Money and markets in the terminal',
		intro: 'Track stock and crypto prices and your positions, keep plain-text double-entry books, and log everyday expenses without a spreadsheet or a finance app.',
		tools: ['hledger', 'bagels', 'ticker', 'cointop', 'alphai-tui', 'gloomberb'],
	},
	{
		slug: 'install-update-software',
		title: 'Install and update software from the terminal',
		intro: 'Install prebuilt binaries straight from GitHub releases, use a faster Homebrew client, update every package manager with one command, and pin language runtimes per project.',
		tools: ['zerobrew', 'eget', 'topgrade', 'x-cmd', 'mise', 'fnm'],
	},
];

type Tool = CollectionEntry<'tools'>;

// Most-starred first, the order people expect from a "best of" page.
export function resolveGuideTools(guide: Guide, allTools: Tool[]): Tool[] {
	const byId = new Map(allTools.map((tool) => [tool.id, tool]));
	const missing = guide.tools.filter((id) => !byId.has(id));
	if (missing.length > 0) {
		throw new Error(`lib/guides.ts: "${guide.slug}" lists unknown tool id(s): ${missing.join(', ')}`);
	}
	return guide.tools.map((id) => byId.get(id)!).sort((a, b) => (b.data.repo_stars ?? -1) - (a.data.repo_stars ?? -1));
}

// The guide's "which should you pick?" entries (lib/guide-picks.ts).
export function resolveGuidePicks(guide: Guide, tools: Tool[]): { tool: Tool; why: string }[] {
	return Object.entries(GUIDE_PICKS[guide.slug] ?? {}).map(([id, why]) => {
		const tool = tools.find((entry) => entry.id === id);
		if (!tool) throw new Error(`lib/guide-picks.ts: "${guide.slug}" recommends "${id}", which that guide doesn't list`);
		return { tool, why };
	});
}

// Guides whose tools mostly come from this category, for the links on its page.
// Every guide belongs to exactly one category (the first listed wins a tie), so
// each one gets a link from a category page.
export function guidesForCategory(category: string, allTools: Tool[]) {
	const categoryOf = new Map(allTools.map((tool) => [tool.id, tool.data.category]));
	const belongs = (guide: Guide) => {
		const counts = new Map<string, number>();
		for (const id of guide.tools) {
			const name = categoryOf.get(id);
			if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
		}
		const [main] = [...counts].sort((a, b) => b[1] - a[1])[0] ?? [];
		return main === category;
	};
	return { alternatives: ALTERNATIVES.filter(belongs), collections: COLLECTIONS.filter(belongs) };
}

// Guides a tool appears in, for the SEE ALSO line on its page.
export function guidesForTool(toolId: string) {
	return {
		alternatives: ALTERNATIVES.filter((guide) => guide.tools.includes(toolId)),
		collections: COLLECTIONS.filter((guide) => guide.tools.includes(toolId)),
	};
}
