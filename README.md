<!-- HEADER:START -->

<div align="center">
  <table border="0">
    <tr>
      <td><a href="https://cli.masoko.net"><img src="frontend/public/favicon.svg" alt="The Terminal Index logo" width="80"></a></td>
      <td align="left">
        <h1>The Terminal Index</h1>
        <strong>A curated directory of the best CLI & TUI tools</strong>
      </td>
    </tr>
  </table>

[![Tools](https://img.shields.io/badge/tools-491-f74c00)](https://cli.masoko.net)
[![Website](https://img.shields.io/badge/website-cli.masoko.net-14151a)](https://cli.masoko.net)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](#contributing)

</div>

<!-- HEADER:END -->

## Features

- **Search & filters** — relevance-ranked search across every listing, filters for category and language, sorting by recently updated or most stars, and a **verified only** view. The filter state lives in the URL, so you can share results.
- **Rich tool pages** — screenshots and demo videos, install commands for each method (cargo, brew, apt, …), supported platforms, and related tools.
- **Live GitHub stats** — stars, last push, repo age and latest release are synced daily from GitHub and Codeberg.
- **Browse by** [categories](https://cli.masoko.net/categories/), [tags](https://cli.masoko.net/tags/) and [languages](https://cli.masoko.net/languages/).
- **Guides** — [modern alternatives](https://cli.masoko.net/alternatives/) to classic commands and apps (`ls`, `grep`, `top`, `vim`, `tmux`, Postman, Spotify, …), plus curated [collections](https://cli.masoko.net/collections/) such as Modern Unix, TUI Git clients, AI coding agents and Kubernetes TUIs.
- **Comments** — sign in with GitHub to leave a comment on any tool page.
- **Community submissions & edits** — add a new tool or suggest changes to an existing listing from the site. Your GitHub account opens the pull request, with no bot in between.
- **README badge & verified listings** — every tool page has a "listed on The Terminal Index" badge you can copy. When a tool's README links back, the listing is marked **✓ verified** and shown first on category, tag and language pages.
- **Feeds & data** — an [RSS feed](https://cli.masoko.net/rss.xml) of newly added and updated tools, and a JSON dump of the full directory at [`/api/tools.json`](https://cli.masoko.net/api/tools.json).

<!-- TOOLS:START -->

**491 tools** across **24 categories** — browse with screenshots, GitHub stats and comments at [cli.masoko.net](https://cli.masoko.net).

[File Management](#file-management) (46) · [Backup, Sync & Transfer](#backup-sync--transfer) (7) · [Shell & Terminal](#shell--terminal) (31) · [Search](#search) (11) · [System Monitoring](#system-monitoring) (24) · [Productivity](#productivity) (16) · [Notes & Documents](#notes--documents) (25) · [Development Tools](#development-tools) (37) · [HTTP & API Clients](#http--api-clients) (13) · [Git](#git) (27) · [Networking](#networking) (34) · [SSH & Remote Access](#ssh--remote-access) (8) · [Email, Chat & Feeds](#email-chat--feeds) (19) · [Text Editors](#text-editors) (23) · [Music & Audio](#music--audio) (21) · [Video & Images](#video--images) (6) · [Security](#security) (12) · [DevOps & Cloud](#devops--cloud) (24) · [Data Processing](#data-processing) (26) · [Databases & SQL](#databases--sql) (15) · [Logs](#logs) (10) · [Fun & Eye Candy](#fun--eye-candy) (20) · [AI](#ai) (22) · [Utilities & Other](#utilities--other) (14)

### File Management

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [archivemount](https://github.com/cybernoid/archivemount) | A fuse filesystem for mounting archives in formats supported by libarchive. | C | 245 (+1) | [Repo](https://github.com/cybernoid/archivemount) |
| [borg-commander](https://0xcd21h.github.io/borg-commander/) | A two-panel file manager with your shell built in. It also shows your containers, processes, ports… | Rust | 27 | [Repo](https://github.com/0xcd21h/borg-commander), [Website](https://0xcd21h.github.io/borg-commander/) |
| [broot](https://dystroy.org/broot/) | A new way to see and navigate directory trees | Rust | 13.3k (+27) | [Repo](https://github.com/Canop/broot), [Website](https://dystroy.org/broot/) |
| [diskonaut](https://github.com/imsnif/diskonaut) | Terminal disk space navigator 🔭 | Rust | 3.2k | [Repo](https://github.com/imsnif/diskonaut) |
| [dua-cli](https://lib.rs/crates/dua-cli) | View disk space usage and delete unwanted data, fast. | Rust | 6.6k (+35) | [Repo](https://github.com/Byron/dua-cli), [Website](https://lib.rs/crates/dua-cli) |
| [duf](https://github.com/muesli/duf) | Disk Usage/Free Utility - a better 'df' alternative | Go | 15.4k (+23) | [Repo](https://github.com/muesli/duf) |
| [dust](https://github.com/bootandy/dust) | A more intuitive version of du in rust | Rust | 12.9k (+77) | [Repo](https://github.com/bootandy/dust) |
| [dutree](https://github.com/nachoparker/dutree) | a tool to analyze file system usage written in Rust | Rust | 876 | [Repo](https://github.com/nachoparker/dutree) |
| [dysk](https://dystroy.org/dysk) | A linux utility to get information on filesystems, like df but better | Rust | 2.9k (+4) | [Repo](https://github.com/canop/dysk), [Website](https://dystroy.org/dysk) |
| [elio](https://elio-fm.github.io/) | Snappy, batteries-included terminal file manager with rich previews. | Rust | 961 (+24) | [Repo](https://github.com/elio-fm/elio), [Website](https://elio-fm.github.io/) |
| [erdtree](https://crates.io/crates/erdtree) | A modern, cross-platform, multi-threaded, and general purpose filesystem and disk-usage utility… | Rust | 2.6k | [Repo](https://github.com/solidiquis/erdtree), [Website](https://crates.io/crates/erdtree) |
| [eza](https://eza.rocks) | A modern, maintained replacement for ls. | Rust | 24.5k (+243) | [Repo](https://github.com/eza-community/eza), [Website](https://eza.rocks) |
| [far2l](https://github.com/elfmz/far2l) | Linux port of FAR v2 | C++ | 2.3k (+6) | [Repo](https://github.com/elfmz/far2l) |
| [fclones](https://github.com/pkolaczk/fclones) | Efficient Duplicate File Finder | Rust | 3.1k (+17) | [Repo](https://github.com/pkolaczk/fclones) |
| [felix](https://kyoheiu.dev/felix/) | tui file manager with vim-like key mapping | Rust | 926 (+1) | [Repo](https://github.com/kyoheiu/felix), [Website](https://kyoheiu.dev/felix/) |
| [Forge TUI](https://creature-studio.github.io/forge/en/) | Terminal file manager, Git client and integrated terminal with mouse and keyboard support. | Rust | 3 | [Repo](https://github.com/creature-studio/forge), [Website](https://creature-studio.github.io/forge/en/) |
| [fselect](https://fselect.rocks) | Find files with SQL-like queries | Rust | 4.5k (+8) | [Repo](https://github.com/jhspetersson/fselect), [Website](https://fselect.rocks) |
| [g](https://equationzhao.github.io/g/) | powerful and cross-platform ls 🌈 | Go | 357 | [Repo](https://github.com/Equationzhao/g), [Website](https://equationzhao.github.io/g/) |
| [gdu](https://github.com/dundee/gdu) | Fast disk usage analyzer with console interface written in Go | Go | 6.3k (+28) | [Repo](https://github.com/dundee/gdu) |
| [joshuto](https://crates.io/crates/joshuto) | ranger-like terminal file manager written in Rust | Rust | 3.7k | [Repo](https://github.com/kamiyaa/joshuto), [Website](https://crates.io/crates/joshuto) |
| [kondo](https://github.com/tbillington/kondo) | Cleans dependencies and build artifacts from your projects. | Rust | 2.6k (+1) | [Repo](https://github.com/tbillington/kondo) |
| [lf](https://github.com/gokcehan/lf) | lf (as in "list files") is a terminal file manager written in Go with a heavy inspiration from… | Go | 9.7k (+16) | [Repo](https://github.com/gokcehan/lf) |
| [lla](https://lla.chaqchase.com) | blazing fast `ls` replacement with superpowers | Rust | 1.2k (+1) | [Repo](https://github.com/chaqchase/lla), [Website](https://lla.chaqchase.com) |
| [logo-ls](https://github.com/Yash-Handa/logo-ls) | A modern ls with VS Code-like file icons and git integration. | Go | 1.2k (+1) | [Repo](https://github.com/Yash-Handa/logo-ls) |
| [lsd](https://github.com/lsd-rs/lsd) | The next gen ls command, with colors and icons. | Rust | 16.4k (+25) | [Repo](https://github.com/lsd-rs/lsd) |
| [lsix](https://github.com/hackerb9/lsix) | Like "ls", but for images. Shows thumbnails in terminal using sixel graphics. | Shell | 4.2k (+3) | [Repo](https://github.com/hackerb9/lsix) |
| [lstr](https://github.com/bgreenwell/lstr) | A fast, minimalist directory tree viewer, written in Rust. | Rust | 1.6k | [Repo](https://github.com/bgreenwell/lstr) |
| [mc](https://midnight-commander.org) | GNU Midnight Commander, a text-mode full-screen file manager. | C | 1.1k (+13) | [Repo](https://github.com/MidnightCommander/mc), [Website](https://midnight-commander.org) |
| [mcommander](https://blue-panels.github.io/mcommander/) | A two-panel file manager continuing GNU Midnight Commander, with panel plugins. | C | 157 (+1) | [Repo](https://github.com/blue-panels/mcommander), [Website](https://blue-panels.github.io/mcommander/) |
| [nat](https://github.com/willdoescode/nat) | ls alternative with useful info and a splash of color 🎨 | Rust | 1.3k | [Repo](https://github.com/willdoescode/nat) |
| [nls](https://github.com/nolight132/nls) | A modern ls with useful tables | Go | 77 | [Repo](https://github.com/nolight132/nls) |
| [nnn](https://github.com/jarun/nnn) | n³ The unorthodox terminal file manager | C | 22.2k (+33) | [Repo](https://github.com/jarun/nnn) |
| [parallel-disk-usage](https://crates.io/crates/parallel-disk-usage) | Highly parallelized, blazing fast directory tree analyzer | Rust | 753 (+3) | [Repo](https://github.com/KSXGitHub/parallel-disk-usage), [Website](https://crates.io/crates/parallel-disk-usage) |
| [pls](https://pls.cli.rs/) | pls is a prettier and powerful ls(1) for the pros. | Rust | 979 (+2) | [Repo](https://github.com/pls-rs/pls), [Website](https://pls.cli.rs/) |
| [ranger](https://ranger.fm) | A VIM-inspired filemanager for the console | Python | 17.5k (+4) | [Repo](https://github.com/ranger/ranger), [Website](https://ranger.fm) |
| [rc](https://github.com/hbbio/rc) | inspired by midnight commander, built with rust | Rust | 36 (+1) | [Repo](https://github.com/hbbio/rc) |
| [RecoverPy](https://github.com/PabloLec/RecoverPy) | Interactively find and recover deleted or :point_right: overwritten :point_left: files from your… | Python | 1.8k (+2) | [Repo](https://github.com/PabloLec/RecoverPy) |
| [rmlint](http://rmlint.rtfd.org) | Extremely fast tool to remove duplicates and other lint from your filesystem | C | 2.5k (+6) | [Repo](https://github.com/sahib/rmlint), [Website](http://rmlint.rtfd.org) |
| [sb](https://sb.masoko.net) | A terminal-based file manager, with batteries included, built for speed and efficiency. | Rust | 4 | [Repo](https://github.com/hjelev/sb), [Website](https://sb.masoko.net) |
| [superfile](https://superfile.dev) | Pretty fancy and modern terminal file manager | Go | 24.3k (+66) | [Repo](https://github.com/yorukot/superfile), [Website](https://superfile.dev) |
| [tfm](https://clarkarch.github.io/tfm-tui/) | 🖱️ Modern mouse-first terminal file manager | TypeScript | 377 (+3) | [Repo](https://github.com/clarkarch/tfm-tui), [Website](https://clarkarch.github.io/tfm-tui/) |
| [vifm](https://vifm.info) | Vifm is a file manager with curses interface, which provides Vim-like environment for managing… | C | 3.3k (+5) | [Repo](https://github.com/vifm/vifm), [Website](https://vifm.info) |
| [walk](https://github.com/antonmedv/walk) | Walk — a terminal navigator; a cd and ls replacement. | Go | 3.7k (+4) | [Repo](https://github.com/antonmedv/walk) |
| [xplr](https://xplr.dev) | A hackable, minimal, fast TUI file explorer | Rust | 4.9k (+10) | [Repo](https://github.com/sayanarijit/xplr), [Website](https://xplr.dev) |
| [yazi](https://yazi-rs.github.io) | Blazing fast terminal file manager written in Rust, based on async I/O. | Rust | 44.4k (+268) | [Repo](https://github.com/sxyazi/yazi), [Website](https://yazi-rs.github.io) |
| [YtreeNova](https://github.com/robkam/ytreenova) | A File Manager for Unix-like Systems | C | 19 | [Repo](https://github.com/robkam/ytreenova) |

### Backup, Sync & Transfer

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [croc](https://getcroc.com) | Easily and securely send things from one computer to another 🐊 📦 | Go | 41.3k (+96) | [Repo](https://github.com/schollz/croc), [Website](https://getcroc.com) |
| [ffsend](https://gitlab.com/timvisee/ffsend) | 📬 Easily and securely share files from the command line. A fully featured Firefox Send client. | Rust | 7.4k (+4) | [Repo](https://github.com/timvisee/ffsend), [Website](https://gitlab.com/timvisee/ffsend) |
| [gobackup](https://gobackup.github.io) | 🗄 CLI tool for backup your databases, files to cloud storages in schedully. | Go | 3.1k (+2) | [Repo](https://github.com/gobackup/gobackup), [Website](https://gobackup.github.io) |
| [rclone](https://rclone.org) | "rsync for cloud storage" - Google Drive, S3, Dropbox, Backblaze B2, OneDrive, Azure Blob and many… | Go | 62.1k (+323) | [Repo](https://github.com/rclone/rclone), [Website](https://rclone.org) |
| [restic](https://restic.net) | Fast, secure, efficient backup program | Go | 38.5k (+529) | [Repo](https://github.com/restic/restic), [Website](https://restic.net) |
| [rsync](https://rsync.samba.org) | An open source utility that provides fast incremental file transfer, with useful features for… | C | 5.5k (+24) | [Repo](https://github.com/RsyncProject/rsync), [Website](https://rsync.samba.org) |
| [termscp](https://termscp.rs) | 🖥 A feature rich terminal UI file transfer and explorer with support for SCP/SFTP/FTP/S3/SMB/WebDAV | Rust | 3.2k (+13) | [Repo](https://github.com/veeso/termscp), [Website](https://termscp.rs) |

### Shell & Terminal

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [atuin](https://atuin.sh/) | ✨ Making your shell magical | Rust | 33.2k (+142) | [Repo](https://github.com/atuinsh/atuin), [Website](https://atuin.sh/) |
| [bat](https://github.com/sharkdp/bat) | A cat(1) clone with syntax highlighting and Git integration. | Rust | 62.1k (+197) | [Repo](https://github.com/sharkdp/bat) |
| [byobu](https://byobu.org) | text window manager, shell multiplexer, integrated DevOps environment | Python | 1.8k (+6) | [Repo](https://github.com/dustinkirkland/byobu), [Website](https://byobu.org) |
| [chezmoi](https://www.chezmoi.io) | Manage your dotfiles across multiple diverse machines, securely. | Go | 22.7k (+118) | [Repo](https://github.com/twpayne/chezmoi), [Website](https://www.chezmoi.io) |
| [Clipboard](https://getclipboard.app/) | 😎🏖️🐬 Your new, 𝙧𝙞𝙙𝙤𝙣𝙠𝙪𝙡𝙞𝙘𝙞𝙤𝙪𝙨𝙡𝙮 smart clipboard manager | C++ | 6k (+8) | [Repo](https://github.com/Slackadays/Clipboard), [Website](https://getclipboard.app/) |
| [flyline](https://github.com/HalFrgrd/flyline) | A Bash plugin to replace readline for a modern line editing experience: syntax highlighting, agent… | Rust | 1.5k (+16) | [Repo](https://github.com/HalFrgrd/flyline) |
| [fzf](https://junegunn.github.io/fzf) | 🌸 A command-line fuzzy finder | Go | 85.2k (+253) | [Repo](https://github.com/junegunn/fzf), [Website](https://junegunn.github.io/fzf) |
| [ghostty-config](https://github.com/Vitruves/ghostty-config) | TUI for Ghostty terminal customization | Go | 222 (+2) | [Repo](https://github.com/Vitruves/ghostty-config) |
| [gum](https://github.com/charmbracelet/gum) | A tool for glamorous shell scripts 🎀 | Go | 24.8k (+43) | [Repo](https://github.com/charmbracelet/gum) |
| [hishtory](https://hishtory.dev) | Your shell history: synced, queryable, and in context | Go | 3.1k | [Repo](https://github.com/ddworken/hishtory), [Website](https://hishtory.dev) |
| [hoard](https://hyde46.github.io/hoard/) | cli command organizer written in rust | Rust | 660 (+1) | [Repo](https://github.com/Hyde46/hoard), [Website](https://hyde46.github.io/hoard/) |
| [hstr](https://projects.mindforger.com/) | Bash and Zsh shell history TUI suggest box - easily view, navigate, search and manage your command… | C | 4.5k | [Repo](https://github.com/dvorka/hstr), [Website](https://projects.mindforger.com/) |
| [inshellisense](https://github.com/microsoft/inshellisense) | IDE style command line auto complete | TypeScript | 10.8k (+4) | [Repo](https://github.com/microsoft/inshellisense) |
| [mcfly](https://github.com/cantino/mcfly) | Fly through your shell history. Great Scott! | Rust | 7.8k (+3) | [Repo](https://github.com/cantino/mcfly) |
| [moor](https://github.com/walles/moor) | Moor is a pager. It's designed to just do the right thing without any configuration. | Go | 1.2k (+2) | [Repo](https://github.com/walles/moor) |
| [nap](https://github.com/maaslalani/nap) | Code snippets in your terminal | Go | 2.2k | [Repo](https://github.com/maaslalani/nap) |
| [navi](https://github.com/denisidoro/navi) | An interactive cheatsheet tool for the command-line | Rust | 18k (+10) | [Repo](https://github.com/denisidoro/navi) |
| [pet](https://github.com/knqyf263/pet) | Simple command-line snippet manager | Go | 5.4k (+2) | [Repo](https://github.com/knqyf263/pet) |
| [psmux](https://psmux.pages.dev/) | Tmux on Windows Powershell - tmux for PowerShell, Windows Terminal, cmd.exe. Includes psmux, pmux,… | PowerShell | 4.1k (+47) | [Repo](https://github.com/psmux/psmux), [Website](https://psmux.pages.dev/) |
| [pueue](https://github.com/Nukesor/pueue) | 🌠 Manage your shell commands. Topics | Rust | 6.5k (+36) | [Repo](https://github.com/Nukesor/pueue) |
| [suvadu](https://suvadu.sh) | Shell history replacement with AI agent tracking and MCP server. Built in Rust, 100% local. | Rust | 135 | [Repo](https://github.com/AppachiTech/suvadu), [Website](https://suvadu.sh) |
| [tealdeer](https://docs.tealdeer.org) | A very fast implementation of tldr in Rust. | Rust | 6.8k (+25) | [Repo](https://github.com/tealdeer-rs/tealdeer), [Website](https://docs.tealdeer.org) |
| [TerminalStyles](https://fcreme.github.io/TerminalStyles/) | Preview and switch between 20 terminal themes instantly. Customize your shell on Windows, macOS and… | PowerShell | 30 | [Repo](https://github.com/fcreme/TerminalStyles), [Website](https://fcreme.github.io/TerminalStyles/) |
| [tldr](https://tldr.sh) | Collaborative cheatsheets for console commands 📚. | Markdown | 64.6k (+124) | [Repo](https://github.com/tldr-pages/tldr), [Website](https://tldr.sh) |
| [tmux](https://tmux.us) | tmux is a terminal multiplexer: it enables a number of terminals to be created, accessed, and… | C | 51.2k (+231) | [Repo](https://github.com/tmux/tmux), [Website](https://tmux.us) |
| [tuios](https://tuios.dev) | A terminal window manager that knows what your agents are doing. Tiling panes, workspaces, sessions… | Go | 7.1k (+93) | [Repo](https://github.com/Gaurav-Gosain/tuios), [Website](https://tuios.dev) |
| [undo](https://undo.edaywalid.com) | Undo what the last shell command did to the filesystem | Go | 402 (+2) | [Repo](https://github.com/edaywalid/undo), [Website](https://undo.edaywalid.com) |
| [viddy](https://github.com/sachaos/viddy) | 👀 A modern watch command. Time machine and pager etc. | Rust | 5.5k (+1) | [Repo](https://github.com/sachaos/viddy) |
| [x-cmd](https://x-cmd.com) | Shell Superpowers for AI Agents. | Awk | 4.8k (+5) | [Repo](https://github.com/x-cmd/x-cmd), [Website](https://x-cmd.com) |
| [zellij](https://zellij.dev) | A terminal workspace with batteries included | Rust | 37k (+274) | [Repo](https://github.com/zellij-org/zellij), [Website](https://zellij.dev) |
| [zoxide](https://crates.io/crates/zoxide) | A smarter cd command. Supports all major shells. | Rust | 41.4k (+289) | [Repo](https://github.com/ajeetdsouza/zoxide), [Website](https://crates.io/crates/zoxide) |

### Search

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [ddgr](https://github.com/jarun/ddgr) | 🦆 DuckDuckGo from the terminal | Python | 3.6k (+8) | [Repo](https://github.com/jarun/ddgr) |
| [fd](https://github.com/sharkdp/fd) | A simple, fast and user-friendly alternative to 'find' | Rust | 45.7k (+278) | [Repo](https://github.com/sharkdp/fd) |
| [igrep](https://github.com/konradsz/igrep) | Interactive Grep | Rust | 852 (+1) | [Repo](https://github.com/konradsz/igrep) |
| [peco](https://github.com/peco/peco) | Simplistic interactive filtering tool | Go | 7.9k (+1) | [Repo](https://github.com/peco/peco) |
| [ripgrep](https://ripgrep.dev) | ripgrep recursively searches directories for a regex pattern while respecting your gitignore | Rust | 71.5k (+399) | [Repo](https://github.com/BurntSushi/ripgrep), [Website](https://ripgrep.dev) |
| [ripgrep-all](https://github.com/phiresky/ripgrep-all) | rga: ripgrep, but also search in PDFs, E-Books, Office documents, zip, tar.gz, etc. | Rust | 10k (+27) | [Repo](https://github.com/phiresky/ripgrep-all) |
| [scooter](https://github.com/thomasschafer/scooter) | Interactive find-and-replace in the terminal | Rust | 1.3k (+4) | [Repo](https://github.com/thomasschafer/scooter) |
| [sd](https://github.com/chmln/sd) | Intuitive find & replace CLI (sed alternative) | Rust | 7.6k (+30) | [Repo](https://github.com/chmln/sd) |
| [television](https://alexpasmantier.github.io/television/) | A very fast, portable and hackable fuzzy finder. | Rust | 6.5k (+16) | [Repo](https://github.com/alexpasmantier/television), [Website](https://alexpasmantier.github.io/television/) |
| [ugrep](https://ugrep.com) | 🔍 ugrep 7.8 file pattern searcher -- a user-friendly, faster, more capable grep replacement. | C++ | 3.4k (+9) | [Repo](https://github.com/Genivia/ugrep), [Website](https://ugrep.com) |
| [ygrep](https://yetidevworks.com/ygrep) | A fast, local, indexed code search tool optimized for AI coding assistants. | Rust | 64 | [Repo](https://github.com/yetidevworks/ygrep), [Website](https://yetidevworks.com/ygrep) |

### System Monitoring

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [abtop](https://github.com/graykode/abtop) | Like htop, but for AI coding agents. Monitor Claude Code & Codex CLI sessions, tokens, context… | Rust | 3.9k (+17) | [Repo](https://github.com/graykode/abtop) |
| [bottom](https://bottom.pages.dev) | Yet another cross-platform graphical process/system monitor. | Rust | 14.5k (+65) | [Repo](https://github.com/ClementTsang/bottom), [Website](https://bottom.pages.dev) |
| [bpftop](https://bpftop.sh) | bpftop provides a dynamic real-time view of running eBPF programs. | C | 2.7k (+3) | [Repo](https://github.com/jfernandez/bpftop), [Website](https://bpftop.sh) |
| [bpytop](https://github.com/aristocratos/bpytop) | Linux/OSX/FreeBSD resource monitor | Python | 10.9k | [Repo](https://github.com/aristocratos/bpytop) |
| [btop](https://github.com/aristocratos/btop) | A monitor of resources | C++ | 35.9k (+158) | [Repo](https://github.com/aristocratos/btop) |
| [cpufetch](https://github.com/Dr-Noob/cpufetch) | Simple yet fancy CPU architecture fetching tool | C | 2.2k (+2) | [Repo](https://github.com/Dr-Noob/cpufetch) |
| [fastfetch](https://github.com/fastfetch-cli/fastfetch) | A maintained, feature-rich and performance oriented, neofetch like system information tool. | C | 25.8k (+125) | [Repo](https://github.com/fastfetch-cli/fastfetch) |
| [glances](http://nicolargo.github.io/glances/) | Glances an Eye on your system. A top/htop alternative for GNU/Linux, BSD, macOS and Windows… | Python | 34.2k (+72) | [Repo](https://github.com/nicolargo/glances), [Website](http://nicolargo.github.io/glances/) |
| [gotop](https://github.com/xxxserxxx/gotop) | A terminal based graphical activity monitor inspired by gtop and vtop | Go | 3.1k (+1) | [Repo](https://github.com/xxxserxxx/gotop) |
| [gtop](https://github.com/aksakalli/gtop) | System monitoring dashboard for terminal | JavaScript | 9.9k | [Repo](https://github.com/aksakalli/gtop) |
| [htop](https://htop.dev/) | htop - an interactive process viewer | C | 8.5k (+24) | [Repo](https://github.com/htop-dev/htop), [Website](https://htop.dev/) |
| [kmon](https://kmon.cli.rs) | Linux Kernel Manager and Activity Monitor 🐧💻 | Rust | 3k (+3) | [Repo](https://github.com/orhun/kmon), [Website](https://kmon.cli.rs) |
| [macchina](https://crates.io/crates/macchina) | A system information frontend with an emphasis on performance. | Rust | 2k (+5) | [Repo](https://github.com/Macchina-CLI/macchina), [Website](https://crates.io/crates/macchina) |
| [macmon](https://docs.rs/macmon) | 🦀🌡️ Real-time system monitor for Apple Silicon Macs. No sudo. TUI, JSON/Prometheus metrics… | Rust | 2.3k (+9) | [Repo](https://github.com/vladkens/macmon), [Website](https://docs.rs/macmon) |
| [metropolis](https://github.com/5c0/metropolis) | A cyberpunk system monitor that transforms kernel metrics into a living terminal skyline. | Rust | 340 (+11) | [Repo](https://github.com/5c0/metropolis) |
| [nvitop](https://nvitop.readthedocs.io) | An interactive NVIDIA-GPU process viewer and beyond, the one-stop solution for GPU process… | Python | 7.3k (+14) | [Repo](https://github.com/XuehaiPan/nvitop), [Website](https://nvitop.readthedocs.io) |
| [nvtop](https://github.com/Syllo/nvtop) | GPU & Accelerator process monitoring for AMD, Apple, Huawei, Intel, NVIDIA and Qualcomm | C | 11.3k (+38) | [Repo](https://github.com/Syllo/nvtop) |
| [procs](https://github.com/dalance/procs) | A modern replacement for ps written in Rust | Rust | 6.3k (+11) | [Repo](https://github.com/dalance/procs) |
| [s-tui](https://amanusk.github.io/s-tui/) | Terminal-based CPU stress and monitoring utility | Python | 5.1k (+2) | [Repo](https://github.com/amanusk/s-tui), [Website](https://amanusk.github.io/s-tui/) |
| [sampler](https://sampler.dev) | Tool for shell commands execution, visualization and alerting. Configured with a simple YAML file. | Go | 14.8k | [Repo](https://github.com/sqshq/sampler), [Website](https://sampler.dev) |
| [sysdig](http://www.sysdig.com/) | Linux system exploration and troubleshooting tool with first class support for containers | C++ | 8.3k | [Repo](https://github.com/draios/sysdig), [Website](http://www.sysdig.com/) |
| [tiptop](https://github.com/nschloe/tiptop) | :desktop_computer: Command-line system monitoring | Python | 2.1k | [Repo](https://github.com/nschloe/tiptop) |
| [usbtree](https://gnomeria.github.io/usbtree/) | Live USB device tree in your terminal. Rust TUI, no root, no libusb. Full activity metrics on… | Rust | 725 (+4) | [Repo](https://github.com/gnomeria/usbtree), [Website](https://gnomeria.github.io/usbtree/) |
| [zenith](https://github.com/bvaisvil/zenith) | Zenith - sort of like top or htop but with zoom-able charts, CPU, GPU, network, and disk usage | Rust | 3.1k | [Repo](https://github.com/bvaisvil/zenith) |

### Productivity

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [alphai-tui](https://alphai.io/tui) | Stock-market TUI with quotes, charts, portfolio tracking, news and SEC insider filings | Rust | 118 (+5) | [Repo](https://github.com/makeev/alphai-tui), [Website](https://alphai.io/tui) |
| [Bagels](https://github.com/EnhancedJax/Bagels) | Powerful expense tracker that lives in your terminal. | Python | 3k (+2) | [Repo](https://github.com/EnhancedJax/Bagels) |
| [calcure](https://anufrievroman.gitbook.io/calcure) | Modern TUI calendar and task manager with minimal and customizable UI. | Python | 2.4k | [Repo](https://github.com/anufrievroman/calcure), [Website](https://anufrievroman.gitbook.io/calcure) |
| [chroncal](https://pkg.go.dev/github.com/douglasdemoura/chroncal) | Terminal-first calendar, todo, and journal manager with iCalendar (RFC 5545) support and CalDAV… | Go | 260 (+4) | [Repo](https://github.com/DouglasdeMoura/chroncal), [Website](https://pkg.go.dev/github.com/douglasdemoura/chroncal) |
| [cointop](https://cointop.sh) | A fast and lightweight interactive terminal based UI application for tracking cryptocurrencies 🚀 | Go | 4.4k (+2) | [Repo](https://github.com/cointop-sh/cointop), [Website](https://cointop.sh) |
| [countdown](https://github.com/antonmedv/countdown) | Terminal countdown timer | Go | 1.3k | [Repo](https://github.com/antonmedv/countdown) |
| [dooit](https://dooit-org.github.io/dooit/) | An awesome TUI todo manager | Python | 3k (+2) | [Repo](https://github.com/dooit-org/dooit), [Website](https://dooit-org.github.io/dooit/) |
| [gloomberb](https://gloom.sh) | Open-source market research, in your terminal. | TypeScript | 3k (+13) | [Repo](https://github.com/gloom-sh/gloomberb), [Website](https://gloom.sh) |
| [gws-cli](https://developers.google.com/workspace) | Google Workspace CLI — one command-line tool for Drive, Gmail, Calendar, Sheets, Docs, Chat, Admin,… | Rust | 33k (+173) | [Repo](https://github.com/googleworkspace/cli/), [Website](https://developers.google.com/workspace) |
| [hledger](https://hledger.org) | Robust, fast, intuitive plain text accounting tool with CLI, TUI and web interfaces. | Haskell | 4.9k (+27) | [Repo](https://github.com/hledgerorg/hledger), [Website](https://hledger.org) |
| [jira-cli](https://github.com/ankitpokhrel/jira-cli) | 🔥 Feature-rich interactive Jira command line. | Go | 6.1k (+6) | [Repo](https://github.com/ankitpokhrel/jira-cli) |
| [khal](https://khal.readthedocs.io/) | 📆 CLI calendar application | Python | 3.1k | [Repo](https://github.com/pimutils/khal), [Website](https://khal.readthedocs.io/) |
| [ticker](https://github.com/achannarasappa/ticker) | Track stocks, crypto, and derivatives prices and positions in real time from your terminal | Go | 6.3k (+6) | [Repo](https://github.com/achannarasappa/ticker) |
| [tuxedo](https://github.com/webstonehq/tuxedo) | A fast, keyboard-driven terminal UI for todo.txt. | Rust | 1.9k (+7) | [Repo](https://github.com/webstonehq/tuxedo) |
| [wtf](http://wtfutil.com) | The personal information dashboard for your terminal | Go | 17.2k (+16) | [Repo](https://github.com/wtfutil/wtf), [Website](http://wtfutil.com) |
| [zeit](https://zeit.observer) | Zeit, erfassen. A command line tool for tracking time. | Go | 596 (+3) | [Repo](https://github.com/mrusme/zeit), [Website](https://zeit.observer) |

### Notes & Documents

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [basalt](https://basalt.page) | TUI Application to manage Obsidian notes directly from the terminal | Rust | 1.4k (+12) | [Repo](https://github.com/erikjuhani/basalt), [Website](https://basalt.page) |
| [bookokrat](https://bugzmanov.github.io/bookokrat) | A terminal EPUB / PDF Book Reader (+djvu) | Rust | 1.4k (+16) | [Repo](https://github.com/bugzmanov/bookokrat), [Website](https://bugzmanov.github.io/bookokrat) |
| [buku](https://github.com/jarun/buku) | 🔖 Personal mini-web in text | Python | 7.3k (+13) | [Repo](https://github.com/jarun/buku) |
| [doxx](https://bgreenwell.github.io/doxx/) | Expose the contents of .docx files without leaving your terminal. Fast, safe, and smart — no Office… | Rust | 3.8k (+8) | [Repo](https://github.com/bgreenwell/doxx), [Website](https://bgreenwell.github.io/doxx/) |
| [ekphos](https://ekphos.nostacks.xyz) | A lightweight, fast, terminal-based markdown research tool inspired by Obsidian | Rust | 1.1k (+1) | [Repo](https://github.com/nostacks/ekphos), [Website](https://ekphos.nostacks.xyz) |
| [emeraldian](https://emeraldian-tui.github.io) | A terminal UI for your Obsidian vault: live-preview notes, backlinks, images, a force-directed… | Rust | 611 (+11) | [Repo](https://github.com/iamrohithrnair/emeraldian), [Website](https://emeraldian-tui.github.io) |
| [frogmouth](https://www.textualize.io/) | A Markdown browser for your terminal | Python | 3.3k (+6) | [Repo](https://github.com/Textualize/frogmouth), [Website](https://www.textualize.io/) |
| [glow](https://github.com/charmbracelet/glow) | Render markdown on the CLI, with pizzazz! 💅🏻 | Go | 28.6k (+114) | [Repo](https://github.com/charmbracelet/glow) |
| [jrnl](https://jrnl.sh) | Collect your thoughts and notes without leaving the command line. | Python | 7.4k (+9) | [Repo](https://github.com/jrnl-org/jrnl), [Website](https://jrnl.sh) |
| [kb](https://github.com/gnebbia/kb) | A minimalist command line knowledge base manager | Python | 3.4k (+4) | [Repo](https://github.com/gnebbia/kb) |
| [lazymark](https://github.com/MathiasDrizzy/lazymark) | Lazy markdown notes, tasks and a Kanban board in your terminal. With a sleepy sloth. | Go | 104 | [Repo](https://github.com/MathiasDrizzy/lazymark) |
| [leaf](https://leaf.rivolink.mg) | Terminal Markdown previewer — GUI-like experience. | Rust | 2.6k (+42) | [Repo](https://github.com/rivolink/leaf), [Website](https://leaf.rivolink.mg) |
| [mcat](https://github.com/Skardyy/mcat) | Terminal image, video, PDF, and Markdown viewer | Rust | 1.5k (+13) | [Repo](https://github.com/Skardyy/mcat) |
| [mdcat](https://crates.io/crates/mdcat) | cat for markdown | Rust | 214 (+8) | [Repo](https://github.com/BIRSAx2/mdcat), [Website](https://crates.io/crates/mdcat) |
| [mdp](https://github.com/visit1985/mdp) | A command-line based markdown presentation tool. | C | 5.3k | [Repo](https://github.com/visit1985/mdp) |
| [nb](https://xwmx.github.io/nb) | CLI and local web plain text note‑taking, bookmarking, and archiving with linking, tagging,… | Shell | 8.5k (+11) | [Repo](https://github.com/xwmx/nb), [Website](https://xwmx.github.io/nb) |
| [pandoc](https://pandoc.org) | Universal markup converter | Haskell | 47.5k (+156) | [Repo](https://github.com/jgm/pandoc), [Website](https://pandoc.org) |
| [patat](https://github.com/jaspervdj/patat) | Terminal-based presentations using Pandoc | Haskell | 2.8k (+3) | [Repo](https://github.com/jaspervdj/patat) |
| [presenterm](https://mfontanini.github.io/presenterm/) | A markdown terminal slideshow tool | Rust | 9.1k (+14) | [Repo](https://github.com/mfontanini/presenterm), [Website](https://mfontanini.github.io/presenterm/) |
| [rayomd](https://butterski.github.io/rayomd-website/) | Markdown to PDF in under a millisecond: one small native binary, no browser, LaTeX or Pandoc. | C++ | 26 (+1) | [Repo](https://github.com/Butterski/rayomd), [Website](https://butterski.github.io/rayomd-website/) |
| [Shoin](https://github.com/nol00p/Shoin) | A no-clutter terminal Markdown editor. Modal editing, Obsidian-style live formatting, an iA Writer… | Rust | 107 (+3) | [Repo](https://github.com/nol00p/Shoin) |
| [slides](http://maaslalani.com/slides/) | Terminal based presentation tool | Go | 11.7k | [Repo](https://github.com/maaslalani/slides), [Website](http://maaslalani.com/slides/) |
| [treemd](https://github.com/epistates/treemd) | A (TUI/CLI) markdown navigator with tree-based structural navigation. | Rust | 766 (+7) | [Repo](https://github.com/epistates/treemd) |
| [tsuzuri](https://tsuzuri-site-eyla.vercel.app/) | Block-based notebook for the terminal. Plain Markdown files, Vim editing, live preview, boards,… | Go | 366 (+3) | [Repo](https://github.com/jaisuriya-11/tsuzuri), [Website](https://tsuzuri-site-eyla.vercel.app/) |
| [wordgrinder](http://cowlark.com/wordgrinder) | A word processor which gets the hell out of your way and lets you get some work done. | Lua | 1.3k (+3) | [Repo](https://github.com/davidgiven/wordgrinder), [Website](http://cowlark.com/wordgrinder) |

### Development Tools

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [asciinema](https://asciinema.org) | Terminal session recorder, streamer and player 📹 | Rust | 18.1k (+21) | [Repo](https://github.com/asciinema/asciinema), [Website](https://asciinema.org) |
| [ast-grep](https://ast-grep.github.io/) | ⚡A CLI tool for code structural search, lint and rewriting. Written in Rust | Rust | 17.3k (+208) | [Repo](https://github.com/ast-grep/ast-grep), [Website](https://ast-grep.github.io/) |
| [bacon](https://dystroy.org/bacon) | background code checker | Rust | 3.5k (+8) | [Repo](https://github.com/Canop/bacon), [Website](https://dystroy.org/bacon) |
| [binsider](https://binsider.dev/) | Analyze ELF binaries like a boss 😼🕵️‍♂️ | Rust | 4.6k (+12) | [Repo](https://github.com/orhun/binsider), [Website](https://binsider.dev/) |
| [blink](https://github.com/jart/blink) | tiniest x86-64-linux emulator | C | 7.6k (+11) | [Repo](https://github.com/jart/blink) |
| [carbon-now-cli](https://github.com/mixn/carbon-now-cli) | 🎨 Beautiful images of your code — from right inside your terminal. | TypeScript | 6k | [Repo](https://github.com/mixn/carbon-now-cli) |
| [cloc](https://github.com/AlDanial/cloc) | cloc counts blank lines, comment lines, and physical lines of source code in many programming… | Perl | 23.7k (+26) | [Repo](https://github.com/AlDanial/cloc) |
| [ComChan](https://github.com/Vaishnav-Sabari-Girish/ComChan/wiki) | A Blazingly Fast Minimal Serial Monitor with serial plottter TUI and more | Rust | 183 (+2) | [Repo](https://github.com/Vaishnav-Sabari-Girish/ComChan), [Website](https://github.com/Vaishnav-Sabari-Girish/ComChan/wiki) |
| [dekit](https://dekit.run/) | Process manager for dev and prod | Rust | 2.9k (+5) | [Repo](https://github.com/pvolok/dekit), [Website](https://dekit.run/) |
| [difftastic](https://difftastic.wilfred.me.uk/) | a structural diff that understands syntax 🟥🟩 | Rust | 26.4k (+38) | [Repo](https://github.com/Wilfred/difftastic), [Website](https://difftastic.wilfred.me.uk/) |
| [dyff](https://github.com/homeport/dyff) | /ˈdʏf/ - diff tool for YAML files, and sometimes JSON | Go | 1.9k (+6) | [Repo](https://github.com/homeport/dyff) |
| [dz6](https://dz6.dev.br) | Fast Vim-inspired hex editor for the terminal | Rust | 223 (+1) | [Repo](https://github.com/mentebinaria/dz6), [Website](https://dz6.dev.br) |
| [euporie](https://euporie.readthedocs.io) | Jupyter notebooks in the terminal | Python | 2.7k | [Repo](https://github.com/joouha/euporie), [Website](https://euporie.readthedocs.io) |
| [fnm](https://fnm.vercel.app) | 🚀 Fast and simple Node.js version manager, built in Rust | Rust | 27.8k (+86) | [Repo](https://github.com/Schniz/fnm), [Website](https://fnm.vercel.app) |
| [fq](https://wader.github.io/fq/) | fq - jq for binary formats. Tool, language and decoders for working with binary formats. | Go | 10.7k | [Repo](https://github.com/wader/fq), [Website](https://wader.github.io/fq/) |
| [freeze](https://github.com/charmbracelet/freeze) | Generate images of code and terminal output 📸 | Go | 5k (+10) | [Repo](https://github.com/charmbracelet/freeze) |
| [grex](https://pemistahl.github.io/grex-js/) | A command-line tool and Rust library with Python bindings for generating regular expressions from… | Rust | 8.3k (+4) | [Repo](https://github.com/pemistahl/grex), [Website](https://pemistahl.github.io/grex-js/) |
| [hexyl](https://github.com/sharkdp/hexyl) | A command-line hex viewer | Rust | 10.4k (+14) | [Repo](https://github.com/sharkdp/hexyl) |
| [hunk](https://hunk.dev) | Review-first terminal diff viewer for agentic coders | TypeScript | 10.1k (+60) | [Repo](https://github.com/modem-dev/hunk), [Website](https://hunk.dev) |
| [hyperfine](https://github.com/sharkdp/hyperfine) | A command-line benchmarking tool | Rust | 29.6k (+78) | [Repo](https://github.com/sharkdp/hyperfine) |
| [jbang](https://jbang.dev) | Unleash the power of java | Java | 1.9k (+3) | [Repo](https://github.com/jbangdev/jbang), [Website](https://jbang.dev) |
| [just](https://just.systems) | 🤖 Just a command runner | Rust | 37.3k (+139) | [Repo](https://github.com/casey/just), [Website](https://just.systems) |
| [lychee](https://lychee.cli.rs) | ⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs and mail addresses… | Rust | 4.3k (+41) | [Repo](https://github.com/lycheeverse/lychee), [Website](https://lychee.cli.rs) |
| [mise](https://mise.en.dev) | dev tools, env vars, task runner | Rust | 37.7k (+532) | [Repo](https://github.com/jdx/mise), [Website](https://mise.en.dev) |
| [reeve](https://yetidevworks.com/reeve) | A TUI based local web development stack for macOS and Linux. | Rust | 110 (+1) | [Repo](https://github.com/yetidevworks/reeve), [Website](https://yetidevworks.com/reeve) |
| [regex-tui](https://github.com/vitor-mariano/regex-tui) | A terminal user interface (TUI) application for testing and visualizing regular expressions in… | Go | 372 (+1) | [Repo](https://github.com/vitor-mariano/regex-tui) |
| [scc](https://github.com/boyter/scc) | Sloc, Cloc and Code: scc is a very fast accurate code counter with complexity calculations and… | Go | 9k (+20) | [Repo](https://github.com/boyter/scc) |
| [scope-rs](https://github.com/matheuswhite/scope-rs) | Multiplatform Serial Monitor made in Rust | Rust | 85 | [Repo](https://github.com/matheuswhite/scope-rs), [Website](https://github.com/matheuswhite/scope-rs) |
| [shellcheck](https://www.shellcheck.net) | ShellCheck, a static analysis tool for shell scripts | Haskell | 40.7k (+217) | [Repo](https://github.com/koalaman/shellcheck), [Website](https://www.shellcheck.net) |
| [silicon](https://github.com/Aloxaf/silicon) | Create beautiful image of your source code. | Rust | 3.6k (+5) | [Repo](https://github.com/Aloxaf/silicon) |
| [snips.sh](https://snips.sh) | ✂️ passwordless, anonymous SSH-powered pastebin with a human-friendly TUI and web UI | Go | 1.3k | [Repo](https://github.com/robherley/snips.sh), [Website](https://snips.sh) |
| [stew](https://stew.sh) | 🥘 An independent package manager for compiled binaries. | Go | 363 | [Repo](https://github.com/marwanhawari/stew), [Website](https://stew.sh) |
| [sttr](https://abhimanyu003.github.io/sttr/) | cross-platform, cli app to perform various operations on string | Go | 1.3k | [Repo](https://github.com/abhimanyu003/sttr), [Website](https://abhimanyu003.github.io/sttr/) |
| [tio](https://tio.github.io) | A serial device I/O tool | C | 3.3k (+8) | [Repo](https://github.com/tio/tio), [Website](https://tio.github.io) |
| [tokei](https://github.com/XAMPPRocky/tokei) | Count your code, quickly. | Rust | 15.3k (+53) | [Repo](https://github.com/XAMPPRocky/tokei) |
| [tuicr](https://tuicr.dev/) | a code review TUI with vim keybindings | Rust | 3.9k (+55) | [Repo](https://github.com/agavra/tuicr), [Website](https://tuicr.dev/) |
| [vhs](https://github.com/charmbracelet/vhs) | Your CLI home video recorder 📼 | Go | 21.7k (+92) | [Repo](https://github.com/charmbracelet/vhs) |

### HTTP & API Clients

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [ali](https://github.com/nakabonne/ali) | Generate HTTP load and plot the results in real-time | Go | 3.9k | [Repo](https://github.com/nakabonne/ali) |
| [ATAC](https://atac.julien-cpsn.com/) | A simple API client (postman like) in your terminal | Rust | 3.8k (+8) | [Repo](https://github.com/Julien-cpsn/ATAC), [Website](https://atac.julien-cpsn.com/) |
| [curlie](https://rs.github.io/curlie) | The power of curl, the ease of use of httpie. | Go | 3.7k (+4) | [Repo](https://github.com/rs/curlie), [Website](https://rs.github.io/curlie) |
| [httplab](https://github.com/qustavo/httplab) | The interactive web server | Go | 4.1k | [Repo](https://github.com/qustavo/httplab) |
| [httpstat](https://github.com/reorx/httpstat) | curl statistics made simple | Python | 6.2k (+1) | [Repo](https://github.com/reorx/httpstat) |
| [hurl](https://hurl.dev) | Hurl, run and test HTTP requests with plain text. | Rust | 19.5k (+26) | [Repo](https://github.com/Orange-OpenSource/hurl), [Website](https://hurl.dev) |
| [noodle](https://noodlerest.dev) | A delicious REST client for your terminal | TypeScript | 450 (+8) | [Repo](https://github.com/wilfredinni/noodle), [Website](https://noodlerest.dev) |
| [oha](https://github.com/hatoo/oha) | Ohayou is a HTTP load generator inspired by rakyll/hey with tui animation. | Rust | 10.8k (+25) | [Repo](https://github.com/hatoo/oha) |
| [payk](https://github.com/yusupkhemraev/payk) | Keyboard-first TUI HTTP client | Go | 13 | [Repo](https://github.com/yusupkhemraev/payk) |
| [posting](https://github.com/darrenburns/posting) | The modern API client that lives in your terminal. | Python | 12.7k (+19) | [Repo](https://github.com/darrenburns/posting) |
| [slumber](https://slumber.lucaspickering.me/) | Terminal-based HTTP/REST client | Rust | 1.2k (+4) | [Repo](https://github.com/LucasPickering/slumber), [Website](https://slumber.lucaspickering.me/) |
| [wuzz](https://github.com/asciimoo/wuzz) | Interactive cli tool for HTTP inspection | Go | 10.8k | [Repo](https://github.com/asciimoo/wuzz) |
| [xh](https://github.com/ducaale/xh) | Friendly and fast tool for sending HTTP requests | Rust | 8.3k (+21) | [Repo](https://github.com/ducaale/xh) |

### Git

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [delta](https://dandavison.github.io/delta/) | A syntax-highlighting pager for git, diff, grep, rg --json, and blame output | Rust | 33.2k (+104) | [Repo](https://github.com/dandavison/delta), [Website](https://dandavison.github.io/delta/) |
| [diffnav](https://github.com/dlvhdr/diffnav) | A git diff pager based on delta but with a file tree, à la GitHub. | Go | 1.7k (+6) | [Repo](https://github.com/dlvhdr/diffnav) |
| [DryDock](https://yetidevworks.com/drydock) | What's uncommitted, unpushed, and unreleased across every repo you own. | Rust | 380 (+4) | [Repo](https://github.com/yetidevworks/drydock), [Website](https://yetidevworks.com/drydock) |
| [forgit](https://github.com/wfxr/forgit) | 💤 A utility tool powered by fzf for using git interactively. | Shell | 5.1k | [Repo](https://github.com/wfxr/forgit) |
| [gh](https://cli.github.com) | GitHub’s official command line tool | Go | 48k (+367) | [Repo](https://github.com/cli/cli), [Website](https://cli.github.com) |
| [gh-dash](https://gh-dash.dev) | A rich terminal UI for GitHub that doesn't break your flow. | Go | 12.9k (+23) | [Repo](https://github.com/dlvhdr/gh-dash), [Website](https://gh-dash.dev) |
| [gh-enhance](https://www.gh-dash.dev/enhance) | A Blazingly Fast Terminal UI for GitHub Actions | Go | 261 (+1) | [Repo](https://github.com/dlvhdr/gh-enhance), [Website](https://www.gh-dash.dev/enhance) |
| [ghgrab](https://ghgrab.readthedocs.io) | A simple, pretty terminal tool that lets you browse and download files from GitHub, GitLab,… | Rust | 1.7k (+9) | [Repo](https://github.com/abhixdd/ghgrab), [Website](https://ghgrab.readthedocs.io) |
| [ghq](https://github.com/x-motemen/ghq) | Remote repository management made easy | Go | 3.9k (+18) | [Repo](https://github.com/x-motemen/ghq) |
| [git-cliff](https://git-cliff.org) | A highly customizable Changelog Generator that follows Conventional Commit specifications ⛰️ | Rust | 12.5k (+49) | [Repo](https://github.com/orhun/git-cliff), [Website](https://git-cliff.org) |
| [git-split-diffs](https://github.com/banga/git-split-diffs) | Syntax highlighted side-by-side diffs in your terminal | TypeScript | 2.7k | [Repo](https://github.com/banga/git-split-diffs) |
| [git-who](https://github.com/sinclairtarget/git-who) | Git blame for file trees | Go | 2.7k | [Repo](https://github.com/sinclairtarget/git-who) |
| [GitGo](https://pypi.org/project/pygitgo/) | Git workflow CLI that wraps add/commit/push into one command, with stash-aware branch switching and… | Python | 21 (+2) | [Repo](https://github.com/Huerte/GitGo), [Website](https://pypi.org/project/pygitgo/) |
| [gitlogue](https://github.com/unhappychoice/gitlogue) | A cinematic Git commit replay tool for the terminal, turning your Git history into a living,… | Rust | 5.3k (+15) | [Repo](https://github.com/unhappychoice/gitlogue) |
| [gitu](https://github.com/altsem/gitu) | A TUI Git client inspired by Magit | Rust | 3k (+13) | [Repo](https://github.com/altsem/gitu) |
| [gitui](https://github.com/gitui-org/gitui) | Blazing 💥 fast terminal-ui for git written in rust 🦀 | Rust | 22.8k (+40) | [Repo](https://github.com/gitui-org/gitui) |
| [gitwig](https://gitwig.dev) | a rust based tui an alternative to sourcetree | Rust | 95 | [Repo](https://github.com/tareqmy/gitwig), [Website](https://gitwig.dev) |
| [GLab](https://gitlab.com/gitlab-org/cli) | The official GitLab CLI | Go | 1.2k (+9) | [Repo](https://gitlab.com/gitlab-org/cli) |
| [grv](https://github.com/rgburke/grv) | GRV is a terminal interface for viewing git repositories | Go | 4.1k | [Repo](https://github.com/rgburke/grv) |
| [jj](https://jj-vcs.dev) | A Git-compatible VCS that is both simple and powerful | Rust | 33.1k (+141) | [Repo](https://github.com/jj-vcs/jj), [Website](https://jj-vcs.dev) |
| [jjui](https://idursun.github.io/jjui/) | jjui is a TUI designed for interacting with the Jujutsu version control system. | Go | 2.3k (+5) | [Repo](https://github.com/idursun/jjui), [Website](https://idursun.github.io/jjui/) |
| [lazygit](https://lazygit.dev/) | simple terminal UI for git commands | Go | 84.9k (+411) | [Repo](https://github.com/jesseduffield/lazygit), [Website](https://lazygit.dev/) |
| [levi](https://github.com/rsdlt/levi) | The fastest blade for your git history. Fuzzy search for you, plain text for your agents. | Rust | 10 | [Repo](https://github.com/rsdlt/levi) |
| [onefetch](https://onefetch.dev) | Command-line Git information tool | Rust | 12.1k (+25) | [Repo](https://github.com/o2sh/onefetch), [Website](https://onefetch.dev) |
| [prettygit](https://jonathanobino.xyz/prettygit/) | Lightweight, read-only Git TUI with interactive commit history, status and syntax-highlighted diffs. | C | 10 (+6) | [Repo](https://github.com/jonathanobino/prettygit), [Website](https://jonathanobino.xyz/prettygit/) |
| [serie](https://lusingander.github.io/serie/) | A rich git commit graph in your terminal, like magic 📚 | Rust | 2.3k (+9) | [Repo](https://github.com/lusingander/serie), [Website](https://lusingander.github.io/serie/) |
| [tig](https://jonas.github.io/tig/) | Text-mode interface for git | C | 13.4k (+8) | [Repo](https://github.com/jonas/tig), [Website](https://jonas.github.io/tig/) |

### Networking

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [AdGuardian-Term](https://adguardian.as93.net) | 🛡️ Terminal-based, real-time traffic monitoring and statistics for your AdGuard Home instance | Rust | 1.7k (+2) | [Repo](https://github.com/Lissy93/AdGuardian-Term), [Website](https://adguardian.as93.net) |
| [bandwhich](https://github.com/imsnif/bandwhich) | Terminal bandwidth utilization tool | Rust | 12.2k (+20) | [Repo](https://github.com/imsnif/bandwhich) |
| [blip](https://picogeeks.com/tools/blip/) | A lightweight internet speed test utility (TUI & command), written in Rust. | Rust | 563 (+329) | [Repo](https://github.com/picogeeks/blip), [Website](https://picogeeks.com/tools/blip/) |
| [bmon](http://jafaral.github.io/bmon/) | bandwidth monitor and rate estimator | C | 1.4k (+1) | [Repo](https://github.com/Jafaral/bmon), [Website](http://jafaral.github.io/bmon/) |
| [dnsglobe](https://github.com/514-labs/dnsglobe) | Global DNS propagation checker TUI — watch a DNS record propagate across 34 public resolvers… | Rust | 1.7k (+7) | [Repo](https://github.com/514-labs/dnsglobe) |
| [dog](https://dns.lookup.dog/) | A command-line DNS client. | Rust | 6.7k (+2) | [Repo](https://github.com/ogham/dog), [Website](https://dns.lookup.dog/) |
| [doggo](https://doggo.mrkaran.dev/) | 🐶 Command-line DNS Client for Humans. Written in Golang | Go | 4.6k (+16) | [Repo](https://github.com/mr-karan/doggo), [Website](https://doggo.mrkaran.dev/) |
| [flow](https://github.com/programmersd21/flow) | 🌊 see your network breathe | Go | 627 (+13) | [Repo](https://github.com/programmersd21/flow) |
| [gping](https://github.com/orf/gping) | Ping, but with a graph | Rust | 12.8k (+13) | [Repo](https://github.com/orf/gping) |
| [impala](https://github.com/pythops/impala) | 🛜 TUI for managing wifi on Linux | Rust | 2.9k (+4) | [Repo](https://github.com/pythops/impala) |
| [kyanos](https://kyanos.io) | Kyanos is a networking analysis tool using eBPF. It can visualize the time packets spend in the… | C | 5.1k (+4) | [Repo](https://github.com/hengyoush/kyanos), [Website](https://kyanos.io) |
| [lsoff](https://github.com/yutat23/lsoff) | CLI / TUI that lists listening TCP/UDP ports | Go | 301 (+14) | [Repo](https://github.com/yutat23/lsoff) |
| [mtr](http://www.bitwizard.nl/mtr/) | Official repository for mtr, a network diagnostic tool | C | 3.4k (+6) | [Repo](https://github.com/traviscross/mtr), [Website](http://www.bitwizard.nl/mtr/) |
| [NBping](https://github.com/hanshuaikang/NBping) | 🏎 Nping mean NB Ping, A Ping Tool in Rust with Real-Time Data and Visualizations | Rust | 2.3k (+4) | [Repo](https://github.com/hanshuaikang/NBping) |
| [nethogs](https://github.com/raboof/nethogs) | NetHogs is a lightweight Linux console utility that monitors network bandwidth usage grouped by… | C++ | 3.7k (+4) | [Repo](https://github.com/raboof/nethogs) |
| [netop](https://crates.io/crates/netop) | Network Top -- Help you monitor network traffic with bpf | Rust | 269 | [Repo](https://github.com/ZingerLittleBee/netop), [Website](https://crates.io/crates/netop) |
| [netwatch](https://www.netwatchlabs.com/labs/netwatch) | Real-time network diagnostics in your terminal. One command, zero config, instant visibility. | Rust | 4.8k (+195) | [Repo](https://github.com/matthart1983/netwatch), [Website](https://www.netwatchlabs.com/labs/netwatch) |
| [Network Doctor](https://networkdoctor.dev/) | Find where your connection breaks. Guided DNS, TCP, TLS, HTTP, proxy, and path-MTU diagnostics in a… | Go | 467 (+5) | [Repo](https://github.com/heymaikol/network-doctor), [Website](https://networkdoctor.dev/) |
| [oryx](https://github.com/pythops/oryx) | 🕵️‍♂️ TUI for sniffing network traffic using eBPF on Linux | Rust | 2.6k (+1) | [Repo](https://github.com/pythops/oryx) |
| [portop](https://padovanl.github.io/portop/) | htop for your ports. Inspect processes, Docker & systemd, detect port drift, audit Compose, and… | Go | 329 (+3) | [Repo](https://github.com/padovanl/portop), [Website](https://padovanl.github.io/portop/) |
| [rustnet](https://github.com/domcyrus/rustnet#quick-start) | Per-process network monitoring for your terminal with deep packet inspection. Cross-platform,… | Rust | 6k (+259) | [Repo](https://github.com/domcyrus/rustnet), [Website](https://github.com/domcyrus/rustnet#quick-start) |
| [RustScan](https://github.com/bee-san/RustScan) | 🤖 The Modern Port Scanner 🤖 | Rust | 21.1k (+91) | [Repo](https://github.com/bee-san/RustScan) |
| [shoal](https://github.com/BT10011/shoal) | Terminal LAN discovery that shows its work | Go | 101 (+1) | [Repo](https://github.com/BT10011/shoal) |
| [slurm](http://github.com/mattthias/slurm/wiki/) | yet another realtime network interface monitor | C | 425 | [Repo](https://github.com/mattthias/slurm), [Website](http://github.com/mattthias/slurm/wiki/) |
| [snitch](https://github.com/karol-broda/snitch) | a prettier way to inspect network connections | Go | 3.5k | [Repo](https://github.com/karol-broda/snitch) |
| [sping](https://crates.io/crates/sping) | A modern ping for humans. Real-time network diagnostics with latency, jitter, gateway/WAN context,… | Rust | 232 (+2) | [Repo](https://github.com/LambdaBytes/sping), [Website](https://crates.io/crates/sping) |
| [tcpdump](https://www.tcpdump.org/) | the TCPdump network dissector | C | 3.3k (+11) | [Repo](https://github.com/the-tcpdump-group/tcpdump), [Website](https://www.tcpdump.org/) |
| [termshark](https://github.com/gcla/termshark) | A terminal UI for tshark, inspired by Wireshark | Go | 10.1k (+10) | [Repo](https://github.com/gcla/termshark) |
| [tproxy](https://go-zero.dev) | A cli tool to proxy and analyze TCP connections. | Go | 3.7k (+1) | [Repo](https://github.com/kevwan/tproxy), [Website](https://go-zero.dev) |
| [trippy](https://trippy.rs) | Trippy combines the functionality of traceroute and ping and is designed to assist with the… | Rust | 8.3k (+48) | [Repo](https://github.com/fujiapple852/trippy), [Website](https://trippy.rs) |
| [ttl](https://github.com/lance0/ttl) | Fast, modern traceroute with real-time TUI, per-hop stats, ASN/geo lookup, ECMP detection, and MPLS… | Rust | 1.5k (+6) | [Repo](https://github.com/lance0/ttl) |
| [whosthere](https://github.com/ramonvermeulen/whosthere) | Local Area Network discovery tool with an interactive Terminal User Interface (TUI) written in Go. | Go | 2.5k (+10) | [Repo](https://github.com/ramonvermeulen/whosthere) |
| [wlctl](https://github.com/aashish-thapa/wlctl) | 🛜 TUI for managing wifi/ethernet/vpn on Linux with Network Manager | Rust | 203 (+1) | [Repo](https://github.com/aashish-thapa/wlctl) |
| [YScan](https://yetidevworks.com/yscan) | A TUI-first network scanner with ARP, mDNS, and SSDP discovery. | Rust | 13 | [Repo](https://github.com/yetidevworks/yscan), [Website](https://yetidevworks.com/yscan) |

### SSH & Remote Access

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [ctty](https://github.com/zsuroy/ctty) | A lightweight, all-in-one connection manager — SSH, Serial, SFTP, Telnet, FTP, WebDAV and S3 in a… | Go | 275 | [Repo](https://github.com/zsuroy/ctty) |
| [dssh](https://dssh.grolmes.com) | The dead-simple SSH connection manager. CLI & TUI. | Go | 87 | [Repo](https://github.com/madLinux7/dssh), [Website](https://dssh.grolmes.com) |
| [lazyssh](https://github.com/Adembc/lazyssh) | A terminal-based SSH manager inspired by lazydocker and k9s - Written in go | Go | 4k (+5) | [Repo](https://github.com/Adembc/lazyssh) |
| [sake](https://sakecli.com) | 🤖 task runner for local and remote hosts | Go | 754 | [Repo](https://github.com/alajmo/sake), [Website](https://sakecli.com) |
| [sshfs](https://github.com/libfuse/sshfs) | A network filesystem client to connect to SSH servers | C | 7.8k (+14) | [Repo](https://github.com/libfuse/sshfs) |
| [sshs](https://github.com/quantumsheep/sshs) | Terminal user interface for SSH | Rust | 1.7k (+3) | [Repo](https://github.com/quantumsheep/sshs) |
| [YTunnel](https://yetidevworks.com/ytunnel) | A TUI-first CLI for managing Cloudflare Tunnels with custom domains. | Rust | 81 (+1) | [Repo](https://github.com/yetidevworks/ytunnel), [Website](https://yetidevworks.com/ytunnel) |
| [zrok](https://zrok.io) | Secure internet sharing made simple. | Go | 4.9k (+18) | [Repo](https://github.com/openziti/zrok), [Website](https://zrok.io) |

### Email, Chat & Feeds

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [aerc](https://aerc-mail.org/) | aerc is an email client for your terminal. | Go | 316 (+2) | [Repo](https://github.com/rjarry/aerc), [Website](https://aerc-mail.org/) |
| [cliflux](https://github.com/spencerwi/cliflux) | A terminal client for Miniflux RSS reader | Rust | 43 | [Repo](https://github.com/spencerwi/cliflux) |
| [devzat](https://github.com/quackduck/devzat) | The devs are over here at devzat, chat over SSH! | Go | 4.1k | [Repo](https://github.com/quackduck/devzat) |
| [himalaya](https://pimalaya.org) | CLI to manage emails | Rust | 8.1k (+227) | [Repo](https://github.com/pimalaya/himalaya), [Website](https://pimalaya.org) |
| [iamb](https://iamb.chat) | A Matrix client for Vim addicts | Rust | 1.3k (+3) | [Repo](https://github.com/ulyssa/iamb), [Website](https://iamb.chat) |
| [irssi](https://irssi.org) | The client of the future | C | 3.2k (+3) | [Repo](https://github.com/irssi/irssi), [Website](https://irssi.org) |
| [matcha](https://matcha.email) | A beautiful and functional email client for your terminal, built with Go and the charming Bubble… | Go | 1.3k (+34) | [Repo](https://github.com/floatpane/matcha), [Website](https://matcha.email) |
| [meli](https://meli-email.org) | meli is a modal terminal email client written in Rust that offers multi-account support across… | Rust | 920 (+4) | [Repo](https://github.com/meli/meli), [Website](https://meli-email.org) |
| [msgvault](https://msgvault.io) | Archive a lifetime of email and chat. Offline search, analytics, and AI query over your full… | Go | 2.3k (+25) | [Repo](https://github.com/kenn-io/msgvault), [Website](https://msgvault.io) |
| [neomutt](https://neomutt.org/) | ✉️ A fast, highly configurable terminal email client with modern patches like a mailbox sidebar and… | C | 3.9k (+9) | [Repo](https://github.com/neomutt/neomutt), [Website](https://neomutt.org/) |
| [newsboat](https://newsboat.org/) | An RSS/Atom feed reader for text terminals | C++ | 4k (+12) | [Repo](https://github.com/newsboat/newsboat), [Website](https://newsboat.org/) |
| [pop](https://github.com/charmbracelet/pop) | Send emails from your terminal 📬 | Go | 2.9k (+3) | [Repo](https://github.com/charmbracelet/pop) |
| [postal](https://postalmail.dev) | A keyboard-driven mail client for the terminal: Gmail, iCloud and any IMAP server, HTML mail with… | Rust | 48 (+39) | [Repo](https://github.com/kryptamine/postal), [Website](https://postalmail.dev) |
| [RTG](https://rozov1.xyz/projects/rtg/) | RTG — a fast, cross-platform Telegram TUI client in Rust, with a CLI for AI agents | Rust | 38 (+6) | [Repo](https://github.com/bercly0b/rtg), [Website](https://rozov1.xyz/projects/rtg/) |
| [slack-term](https://github.com/jpbruinsslot/slack-term) | Slack client for your terminal | Go | 6.6k | [Repo](https://github.com/jpbruinsslot/slack-term) |
| [tidemail](https://github.com/allisonhere/tidemail) | TUI Key first email client | Go | 345 (+30) | [Repo](https://github.com/allisonhere/tidemail) |
| [tmail](https://crates.io/crates/tmail) | A terminal email client with a spatial workspace for conversations. | Rust | 78 (+1) | [Repo](https://github.com/tuna4ll/tmail), [Website](https://crates.io/crates/tmail) |
| [tuimessenger](https://github.com/whyyor/tuimessenger) | WhatsApp, Telegram, Slack, Instagram, Messenger and Signal in one terminal app | Go | 255 (+10) | [Repo](https://github.com/whyyor/tuimessenger) |
| [weechat](https://weechat.org) | The extensible chat client. | C | 3.4k (+7) | [Repo](https://github.com/weechat/weechat), [Website](https://weechat.org) |

### Text Editors

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [ad](https://crates.io/crates/ad-editor) | an adaptable text editor | Rust | 768 (+6) | [Repo](https://github.com/sminez/ad), [Website](https://crates.io/crates/ad-editor) |
| [amp](https://amp.rs) | A complete text editor for your terminal. | Rust | 4.1k (+2) | [Repo](https://github.com/jmacdonald/amp), [Website](https://amp.rs) |
| [bluerig](https://blue-panels.github.io/bluerig/) | A terminal IDE grown out of mcedit, the editor of Midnight Commander. | C | 12 | [Repo](https://github.com/blue-panels/bluerig), [Website](https://blue-panels.github.io/bluerig/) |
| [cleecode](https://cleecode.marunja.com/) | A terminal IDE written in Rust: micro-style editor, file tree, integrated terminals, syntax… | Rust | 92 | [Repo](https://github.com/msavox/cleecode), [Website](https://cleecode.marunja.com/) |
| [croft](https://docs.croft.software) | VSCode-style TUI written in Rust | Rust | 68 | [Repo](https://codeberg.org/vitali87/croft), [Website](https://docs.croft.software) |
| [edit](https://github.com/microsoft/edit) | We all edit. | Rust | 15k (+136) | [Repo](https://github.com/microsoft/edit) |
| [emacs](https://github.com/emacs-mirror/emacs) | GNU Emacs is an extensible, customizable, free/libre text editor — and more. | C | 5.3k (+18) | [Repo](https://github.com/emacs-mirror/emacs) |
| [Flow Control](https://flow-control.dev) | Flow Control: a programmer's text editor | Zig | 2.6k (+17) | [Repo](https://github.com/neurocyte/flow), [Website](https://flow-control.dev) |
| [fresh](https://getfresh.dev) | A powerful terminal text editor and IDE. | Rust | 9.9k (+112) | [Repo](https://github.com/sinelaw/fresh), [Website](https://getfresh.dev) |
| [helix](https://helix-editor.com) | A post-modern modal text editor. | Rust | 47.5k (+228) | [Repo](https://github.com/helix-editor/helix), [Website](https://helix-editor.com) |
| [kakoune](http://kakoune.org) | mawww's experiment for a better code editor | C++ | 11.2k (+16) | [Repo](https://github.com/mawww/kakoune), [Website](http://kakoune.org) |
| [kibi](https://github.com/ilai-deutel/kibi) | A text editor in ≤1024 lines of code, written in Rust | Rust | 2k (+1) | [Repo](https://github.com/ilai-deutel/kibi) |
| [Kiwi](https://github.com/0x4D696E61/Kiwi) | A Windows-native modal terminal editor built around WASD navigation. | C++ | 2 | [Repo](https://github.com/0x4D696E61/Kiwi), [Website](https://github.com/0x4D696E61/Kiwi) |
| [mango-editor](https://markvarga.github.io/mango-editor/) | Mango (mg) — fast, pure-Go terminal IDE with multi-server LSP, Magit-style Git, embedded PTY AI… | Go | 13 (+2) | [Repo](https://github.com/MarkVarga/mango-editor), [Website](https://markvarga.github.io/mango-editor/) |
| [micro](https://micro-editor.github.io/) | A modern and intuitive terminal-based text editor | Go | 30.2k (+52) | [Repo](https://github.com/micro-editor/micro), [Website](https://micro-editor.github.io/) |
| [neovim](https://neovim.io) | Vim-fork focused on extensibility and usability | Vim Script | 105k (+306) | [Repo](https://github.com/neovim/neovim), [Website](https://neovim.io) |
| [orbiton](https://roboticoverlords.org/orbiton) | Snappy and configuration-free text editor/IDE for the terminal. | Go | 739 (+2) | [Repo](https://github.com/xyproto/orbiton), [Website](https://roboticoverlords.org/orbiton) |
| [ox](https://github.com/curlpipe/ox) | The simple but flexible text editor | Rust | 3.8k (+9) | [Repo](https://github.com/curlpipe/ox) |
| [slap](https://github.com/slap-editor/slap) | Sublime-like terminal-based text editor | JavaScript | 6.2k | [Repo](https://github.com/slap-editor/slap) |
| [termide](https://termide.github.io) | All-in-one terminal workspace for desktops and servers: editor with LSP, file manager with… | Rust | 206 (+5) | [Repo](https://github.com/termide/termide), [Website](https://termide.github.io) |
| [toast](https://paradise-runner.github.io/toast/) | a batteries-included, beautiful, in-terminal IDE | Go | 298 (+1) | [Repo](https://github.com/paradise-runner/toast), [Website](https://paradise-runner.github.io/toast/) |
| [ttt](https://tttedit.dev/) | A terminal text editor IDE. A real alternative to VS Code, Zed, and Sublime that runs in your… | Go | 1.5k (+125) | [Repo](https://github.com/eugenioenko/ttt), [Website](https://tttedit.dev/) |
| [vim](https://www.vim.org) | Vim is a greatly improved version of the good old UNIX editor Vi. | Vim Script | 41.7k (+233) | [Repo](https://github.com/vim/vim), [Website](https://www.vim.org) |

### Music & Audio

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [AetherTune](https://github.com/nevermore23274/AetherTune) | A terminal-based internet radio player with real-time audio visualization, built in Rust. | Rust | 131 | [Repo](https://github.com/nevermore23274/AetherTune) |
| [cava](https://github.com/karlstav/cava) | Cross-platform Audio Visualizer | C | 6.6k (+29) | [Repo](https://github.com/karlstav/cava) |
| [cliamp](http://www.cliamp.stream) | cliamp - Terminal music player inspired by winamp | Go | 4.9k (+55) | [Repo](https://github.com/bjarneo/cliamp), [Website](http://www.cliamp.stream) |
| [cmus](https://cmus.github.io/) | Small, fast and powerful console music player for Unix-like operating systems. | C | 6.3k (+9) | [Repo](https://github.com/cmus/cmus), [Website](https://cmus.github.io/) |
| [gtm](https://gtmd.dev) | 📻 gtm(d) is a feature rich terminal audio player. | Rust | 53 | [Repo](https://github.com/prjctimg/gtm), [Website](https://gtmd.dev) |
| [kew](https://kewplayer.com) | Music for the Shell. kew is an immersive and fast music player that allows you to listen to music… | C | 3.3k (+14) | [Repo](https://github.com/ravachol/kew), [Website](https://kewplayer.com) |
| [lyrtui](http://masoko.net/lyrtui/) | Fast and good looking TUI for Lyrion Music Server | Rust | 26 | [Repo](https://github.com/hjelev/lyrtui), [Website](http://masoko.net/lyrtui/) |
| [mocp](http://moc.daper.net) | Music On Console Player | C | 435 | [Repo](https://github.com/jonsafari/mocp), [Website](http://moc.daper.net) |
| [musikcube](https://musikcube.com) | a cross-platform, terminal-based music player, audio engine, metadata indexer, and server in c++ | C++ | 4.9k (+8) | [Repo](https://github.com/clangen/musikcube), [Website](https://musikcube.com) |
| [Myx](https://github.com/HaseebKhalid1507/Myx) | Spotify player for the terminal. With reactive themes. | Rust | 277 (+3) | [Repo](https://github.com/HaseebKhalid1507/Myx) |
| [ncspot](https://github.com/hrkfdn/ncspot) | Cross-platform ncurses Spotify client written in Rust, inspired by ncmpc and the likes. | Rust | 6.8k (+8) | [Repo](https://github.com/hrkfdn/ncspot) |
| [NoctaVox](https://github.com/Jaxx497/NoctaVox) | Local TUI Music Player | Rust | 390 (+2) | [Repo](https://github.com/Jaxx497/NoctaVox) |
| [rmpc](https://rmpc.mierak.dev) | A modern, configurable, terminal based MPD Client with album art support via various terminal image… | Rust | 3.6k (+25) | [Repo](https://github.com/mierak/rmpc), [Website](https://rmpc.mierak.dev) |
| [smolify](https://github.com/lunguini/smolify) | A small, fast Spotify client for the terminal, desktop and web. | Go | 22 (+2) | [Repo](https://github.com/lunguini/smolify) |
| [spotatui](https://spotatui.com) | A fast, standalone terminal music player in Rust: native Spotify streaming plus local, Subsonic,… | Rust | 2k (+33) | [Repo](https://github.com/LargeModGames/spotatui), [Website](https://spotatui.com) |
| [spotify-player](https://github.com/aome510/spotify-player) | A Spotify player in the terminal with full feature parity | Rust | 7.4k (+34) | [Repo](https://github.com/aome510/spotify-player) |
| [spotify-tui](https://github.com/Rigellute/spotify-tui) | Spotify for the terminal written in Rust 🚀 | Rust | 19.4k | [Repo](https://github.com/Rigellute/spotify-tui) |
| [SpottyTUI](https://github.com/wintercraxker/SpottyTUI) | A lightweight, customizable Spotify companion for Linux, built with Rust and Ratatui. | Rust | 28 (+2) | [Repo](https://github.com/wintercraxker/SpottyTUI) |
| [termusic](https://github.com/tramhao/termusic) | Music Player TUI written in Rust | Rust | 2.3k (+11) | [Repo](https://github.com/tramhao/termusic) |
| [waxon](https://waxon.danfry.dev) | A vim-modal Spotify client for the terminal | Go | 67 | [Repo](https://github.com/danfry1/waxon), [Website](https://waxon.danfry.dev) |
| [wiremix](https://github.com/tsowell/wiremix) | Simple TUI audio mixer for PipeWire | Rust | 1.1k (+4) | [Repo](https://github.com/tsowell/wiremix) |

### Video & Images

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [gifski](https://gif.ski) | GIF encoder based on libimagequant (pngquant). Squeezes maximum possible quality from the awful GIF… | Rust | 5.8k (+19) | [Repo](https://github.com/imageoptim/gifski), [Website](https://gif.ski) |
| [gowall](https://achno.github.io/gowall-docs/) | Convert any wallpaper to your color scheme (Catppuccin, Nord, Gruvbox and more), plus palette… | Go | 2.4k (+26) | [Repo](https://github.com/Achno/gowall), [Website](https://achno.github.io/gowall-docs/) |
| [kari](https://github.com/Dhairya3391/kari) | Kari just a tui for getting media from providers and playing it in your media player with nice to… | Go | 88 (+3) | [Repo](https://github.com/Dhairya3391/kari), [Website](https://github.com/Dhairya3391/kari) |
| [mpv](https://mpv.io) | 🎥 Command line media player | C | 39k (+290) | [Repo](https://github.com/mpv-player/mpv), [Website](https://mpv.io) |
| [tork](https://github.com/melqtx/tork) | cli for searching and downloading torrents | Go | 657 (+5) | [Repo](https://github.com/melqtx/tork) |
| [yt-dlp](https://discord.gg/H5MNcFW63r) | A feature-rich command-line audio/video downloader | Python | 220k (+3.6k) | [Repo](https://github.com/yt-dlp/yt-dlp), [Website](https://discord.gg/H5MNcFW63r) |

### Security

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [age](https://age-encryption.org) | A simple, modern and secure encryption tool (and Go library) with small explicit keys, no config… | Go | 25.2k (+238) | [Repo](https://github.com/FiloSottile/age), [Website](https://age-encryption.org) |
| [cariddi](https://edoardottt.com/) | Take a list of domains, crawl urls and scan for endpoints, secrets, api keys, file extensions,… | Go | 4k (+6) | [Repo](https://github.com/edoardottt/cariddi), [Website](https://edoardottt.com/) |
| [f*ck_data_brokers](https://databrokers.dev/) | Local privacy-rights CLI for drafting and tracking data-broker deletion requests | Python | 15.1k (+3.6k) | [Repo](https://github.com/gary23w/f-ck_data_brokers), [Website](https://databrokers.dev/) |
| [ffuf](https://github.com/ffuf/ffuf) | Fast web fuzzer written in Go | Go | 17.3k (+74) | [Repo](https://github.com/ffuf/ffuf) |
| [gopass](https://www.gopass.pw/) | The slightly more awesome standard unix password manager for teams | Go | 7.4k (+20) | [Repo](https://github.com/gopasspw/gopass), [Website](https://www.gopass.pw/) |
| [gpg-tui](https://blog.orhun.dev/introducing-gpg-tui/) | Manage your GnuPG keys with ease! 🔐 | Rust | 1.8k (+5) | [Repo](https://github.com/orhun/gpg-tui), [Website](https://blog.orhun.dev/introducing-gpg-tui/) |
| [hashcat](https://hashcat.net/hashcat/) | World's fastest and most advanced password recovery utility | C | 27.7k (+120) | [Repo](https://github.com/hashcat/hashcat), [Website](https://hashcat.net/hashcat/) |
| [mitmproxy](https://mitmproxy.org) | An interactive TLS-capable intercepting HTTP proxy for penetration testers and software developers. | Python | 48.4k (+599) | [Repo](https://github.com/mitmproxy/mitmproxy), [Website](https://mitmproxy.org) |
| [radare2](https://www.radare.org) | UNIX-like reverse engineering framework and command-line toolset | C | 25.8k (+90) | [Repo](https://github.com/radareorg/radare2), [Website](https://www.radare.org) |
| [rizin](https://rizin.re) | UNIX-like reverse engineering framework and command-line toolset. | C | 4.4k (+62) | [Repo](https://github.com/rizinorg/rizin), [Website](https://rizin.re) |
| [S3Scanner](https://github.com/sa7mon/S3Scanner/discussions/135) | Scan for misconfigured S3 buckets across S3-compatible APIs! | Go | 3.2k (+7) | [Repo](https://github.com/sa7mon/S3Scanner), [Website](https://github.com/sa7mon/S3Scanner/discussions/135) |
| [sherlock](https://sherlockproject.xyz) | Hunt down social media accounts by username across social networks | Python | 125k (+1.6k) | [Repo](https://github.com/sherlock-project/sherlock), [Website](https://sherlockproject.xyz) |

### DevOps & Cloud

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [act](https://nektosact.com) | Run your GitHub Actions locally 🚀 | Go | 73.1k (+128) | [Repo](https://github.com/nektos/act), [Website](https://nektosact.com) |
| [az2aws](https://github.com/kuma0128/az2aws) | Sign in to the AWS CLI with Microsoft Entra ID and refresh temporary credentials for named profiles | TypeScript | 12 | [Repo](https://github.com/kuma0128/az2aws) |
| [bencher](https://bencher.dev) | 🐰 Bencher - Continuous Benchmarking | Rust | 952 (+8) | [Repo](https://github.com/bencherdev/bencher), [Website](https://bencher.dev) |
| [cloudlens](https://one2n.gitbook.io/docs/) | k9s like CLI for AWS and GCP | Go | 596 | [Repo](https://github.com/one2nc/cloudlens), [Website](https://one2n.gitbook.io/docs/) |
| [ctop](https://ctop.sh) | Top-like interface for container metrics | Go | 17.9k (+3) | [Repo](https://github.com/bcicen/ctop), [Website](https://ctop.sh) |
| [dive](https://github.com/wagoodman/dive) | A tool for exploring each layer in a docker image | Go | 54.9k (+45) | [Repo](https://github.com/wagoodman/dive) |
| [dry](http://moncho.github.io/dry/) | dry - A Docker manager for the terminal @ | Go | 3.3k (+1) | [Repo](https://github.com/moncho/dry), [Website](http://moncho.github.io/dry/) |
| [dtop](https://dtop.dev/) | Terminal dashboard for Docker monitoring across multiple hosts with Dozzle integration. | Rust | 1.5k (+11) | [Repo](https://github.com/amir20/dtop), [Website](https://dtop.dev/) |
| [Emisar MCP bridge](https://emisar.dev/docs/mcp-reference#command-line) | CLI and MCP bridge for policy-checked infrastructure operations. | Go | 470 | [Repo](https://github.com/AndrewDryga/emisar), [Website](https://emisar.dev/docs/mcp-reference#command-line) |
| [ephact](https://codeberg.org/gbrennon/ephact) | Rust crate that runs supported workflows locally in Linux containers. | Rust | 2 | [Repo](https://codeberg.org/gbrennon/ephact), [Website](https://codeberg.org/gbrennon/ephact) |
| [grafatui](https://fedexist.github.io/grafatui/) | Explore Prometheus metrics and Grafana dashboards directly from your terminal, even over SSH. 🦀 📈 | Rust | 119 (+29) | [Repo](https://github.com/fedexist/grafatui), [Website](https://fedexist.github.io/grafatui/) |
| [isd](https://kainctl.github.io/isd/) | isd (interactive systemd) – a better way to work with systemd units | Python | 2.2k | [Repo](https://github.com/kainctl/isd), [Website](https://kainctl.github.io/isd/) |
| [k10s](http://oss.p10node.com) | Kubernetes TUI you can click. Instant search, logs/exec/port-forward, 7 themes, context-aware AI.… | Go | 314 (+4) | [Repo](https://github.com/p10node/k10s), [Website](http://oss.p10node.com) |
| [k9s](https://k9scli.io) | 🐶 Kubernetes CLI To Manage Your Clusters In Style! | Go | 35.4k (+160) | [Repo](https://github.com/derailed/k9s), [Website](https://k9scli.io) |
| [kdash](https://kdash-rs.github.io) | A simple and fast dashboard for Kubernetes | Rust | 2.6k (+7) | [Repo](https://github.com/kdash-rs/kdash), [Website](https://kdash-rs.github.io) |
| [kudu](https://github.com/pythops/kudu) | 📦 TUI VM Manager on Linux | Rust | 225 (+10) | [Repo](https://github.com/pythops/kudu) |
| [lazydocker](https://lazydocker.com) | The lazier way to manage everything docker | Go | 53.7k (+69) | [Repo](https://github.com/jesseduffield/lazydocker), [Website](https://lazydocker.com) |
| [process-compose](https://f1bonacc1.github.io/process-compose/) | Process Compose is a simple and flexible scheduler and orchestrator to manage non-containerized… | Go | 3k (+31) | [Repo](https://github.com/F1bonacc1/process-compose), [Website](https://f1bonacc1.github.io/process-compose/) |
| [sidekick](https://www.sidekickdeploy.com) | Bare metal to production ready in mins; your own fly server on your VPS. | Go | 7.6k | [Repo](https://github.com/mightymoud/sidekick), [Website](https://www.sidekickdeploy.com) |
| [sofka](https://sofka.rs) | A reimagining of k9s with one generic object pipeline instead of a renderer per resource kind | Rust | 2.1k (+24) | [Repo](https://github.com/nklmilojevic/sofka/), [Website](https://sofka.rs) |
| [systemctl-tui](https://github.com/rgwood/systemctl-tui) | A fast, simple TUI for interacting with systemd services and their logs | Rust | 2.1k (+1) | [Repo](https://github.com/rgwood/systemctl-tui) |
| [taws](https://github.com/huseyinbabal/taws) | Terminal UI for AWS (taws) - A terminal-based AWS resource viewer and manager | Rust | 2.3k | [Repo](https://github.com/huseyinbabal/taws) |
| [wrkflw](https://github.com/bahdotsh/wrkflw) | Validate and Run GitHub Actions locally. | Rust | 3.4k (+11) | [Repo](https://github.com/bahdotsh/wrkflw), [Website](https://github.com/bahdotsh/wrkflw) |
| [zizmor](http://docs.zizmor.sh/) | Static analysis for GitHub Actions (and more) | Rust | 7.4k (+66) | [Repo](https://github.com/zizmorcore/zizmor), [Website](http://docs.zizmor.sh/) |

### Data Processing

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [csvlens](https://github.com/YS-L/csvlens) | Command line csv viewer | Rust | 4.1k (+18) | [Repo](https://github.com/YS-L/csvlens) |
| [fx](https://fx.wtf) | Terminal JSON viewer & processor | Go | 20.8k (+7) | [Repo](https://github.com/antonmedv/fx), [Website](https://fx.wtf) |
| [jaq](https://github.com/01mf02/jaq) | A jq clone focussed on correctness, speed, and simplicity | Rust | 3.9k (+20) | [Repo](https://github.com/01mf02/jaq) |
| [jc](https://github.com/kellyjonbrazil/jc) | CLI tool and python library that converts the output of popular command-line tools, file-types, and… | Python | 8.7k (+3) | [Repo](https://github.com/kellyjonbrazil/jc) |
| [jid](https://github.com/simeji/jid) | json incremental digger | Go | 7.2k | [Repo](https://github.com/simeji/jid) |
| [jless](https://jless.io) | jless is a command-line JSON viewer designed for reading, exploring, and searching through JSON… | Rust | 5.5k (+7) | [Repo](https://github.com/PaulJuliusMartinez/jless), [Website](https://jless.io) |
| [jnv](https://github.com/ynqa/jnv) | Interactive JSON filter using jq | Rust | 6.2k (+4) | [Repo](https://github.com/ynqa/jnv) |
| [jq](https://jqlang.org) | Command-line JSON processor | C | 36.6k | [Repo](https://github.com/jqlang/jq), [Website](https://jqlang.org) |
| [jqp](https://github.com/noahgorstein/jqp) | A TUI playground to experiment with jq | Go | 2.9k | [Repo](https://github.com/noahgorstein/jqp) |
| [miller](https://miller.readthedocs.io) | Miller is like awk, sed, cut, join, and sort for name-indexed data such as CSV, TSV, and tabular… | Go | 10.1k (+10) | [Repo](https://github.com/johnkerl/miller), [Website](https://miller.readthedocs.io) |
| [mq](https://mqlang.org) | A jq-like Markdown query language for command-line processing | Rust | 1.1k (+8) | [Repo](https://github.com/harehare/mq), [Website](https://mqlang.org) |
| [nothing-less](https://mpryor.github.io/nothing-less/) | A TUI pager with advanced support for tabular data, inferring/swapping delimiters, and real-time… | Python | 312 (+23) | [Repo](https://github.com/mpryor/nothing-less), [Website](https://mpryor.github.io/nothing-less/) |
| [pspg](https://github.com/okbob/pspg) | Unix pager (with very rich functionality) designed for work with tables. Designed for PostgreSQL,… | C | 2.7k (+2) | [Repo](https://github.com/okbob/pspg) |
| [qo](https://github.com/kiki-ki/go-qo) | qo is an interactive minimalist TUI to query JSON and CSV using SQL. | Go | 408 (+1) | [Repo](https://github.com/kiki-ki/go-qo) |
| [qsv](https://qsv.dathere.com) | Blazing-fast, Neuro-symbolic Data-Wrangling toolkit | Rust | 3.9k (+13) | [Repo](https://github.com/dathere/qsv), [Website](https://qsv.dathere.com) |
| [rura](https://github.com/tlipinski/rura) | Interactive TUI scratchpad for building shell pipelines | Rust | 348 (+1) | [Repo](https://github.com/tlipinski/rura) |
| [sc-im](https://github.com/andmarti1424/sc-im) | sc-im - Spreadsheet Calculator Improvised -- An ncurses spreadsheet program for terminal | C | 5.7k (+4) | [Repo](https://github.com/andmarti1424/sc-im) |
| [sheets](https://github.com/maaslalani/sheets) | Terminal based spreadsheet tool | Go | 2.3k (+5) | [Repo](https://github.com/maaslalani/sheets) |
| [tabiew](https://github.com/shshemi/tabiew) | A lightweight TUI application to view and query tabular data files, such as CSV, TSV, and parquet. | Rust | 3.2k (+5) | [Repo](https://github.com/shshemi/tabiew) |
| [tennis](https://github.com/gurgeous/tennis) | stylish CSV tables in your terminal | Rust | 944 (+2) | [Repo](https://github.com/gurgeous/tennis) |
| [up](https://github.com/akavel/up) | Ultimate Plumber is a tool for writing Linux pipes with instant live preview | Go | 8.9k (+2) | [Repo](https://github.com/akavel/up) |
| [visidata](http://visidata.org) | A terminal spreadsheet multitool for discovering and arranging data | Python | 9.6k (+13) | [Repo](https://github.com/saulpw/visidata), [Website](http://visidata.org) |
| [xan](https://github.com/medialab/xan) | The CSV magician | Rust | 4.6k (+16) | [Repo](https://github.com/medialab/xan) |
| [xleak](https://github.com/bgreenwell/xleak) | A fast terminal Excel viewer with an interactive TUI. | Rust | 1.5k (+8) | [Repo](https://github.com/bgreenwell/xleak) |
| [YouPlot](https://github.com/red-data-tools/YouPlot) | A command line tool that draw plots on the terminal. | Ruby | 4.9k (+3) | [Repo](https://github.com/red-data-tools/YouPlot) |
| [yq](https://kislyuk.github.io/yq/) | Command-line YAML, XML, TOML processor - jq wrapper for YAML/XML/TOML documents | Python | 3k (+4) | [Repo](https://github.com/kislyuk/yq), [Website](https://kislyuk.github.io/yq/) |

### Databases & SQL

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [dblab](https://dblab.app) | The database client every command line junkie deserves. | Go | 3.3k (+13) | [Repo](https://github.com/danvergara/dblab), [Website](https://dblab.app) |
| [gobang](https://github.com/TaKO8Ki/gobang) | A cross-platform TUI database management tool written in Rust | Rust | 3.3k (+1) | [Repo](https://github.com/TaKO8Ki/gobang) |
| [goose](http://pressly.github.io/goose/) | A database migration tool. Supports SQL migrations and Go functions. | Go | 11.9k (+41) | [Repo](https://github.com/pressly/goose), [Website](http://pressly.github.io/goose/) |
| [harlequin](https://harlequin.sh) | The SQL IDE for Your Terminal. | Python | 6.6k (+12) | [Repo](https://github.com/tconbeer/harlequin), [Website](https://harlequin.sh) |
| [iredis](https://iredis.xbin.io) | Interactive Redis: A Terminal Client for Redis with AutoCompletion and Syntax Highlighting. | Python | 2.8k | [Repo](https://github.com/laixintao/iredis), [Website](https://iredis.xbin.io) |
| [lazysql](https://github.com/jorgerojas26/lazysql) | A cross-platform TUI database management tool written in Go. | Go | 4.5k (+17) | [Repo](https://github.com/jorgerojas26/lazysql) |
| [mycli](http://mycli.net) | Rich MySQL Terminal Client with AutoCompletion, Syntax Highlighting, and Dataframes | Python | 12k (+1) | [Repo](https://github.com/dbcli/mycli), [Website](http://mycli.net) |
| [octosql](https://github.com/cube2222/octosql) | OctoSQL is a query tool that allows you to join, analyse and transform data from multiple databases… | Go | 5.3k | [Repo](https://github.com/cube2222/octosql) |
| [pgcli](http://pgcli.com) | Postgres CLI with autocompletion and syntax highlighting | Python | 13.5k | [Repo](https://github.com/dbcli/pgcli), [Website](http://pgcli.com) |
| [rainfrog](https://crates.io/crates/rainfrog) | 🐸 a database tool for the terminal | Rust | 5.5k (+15) | [Repo](https://github.com/achristmascarl/rainfrog), [Website](https://crates.io/crates/rainfrog) |
| [sq](https://sq.io) | sq data wrangler | Go | 2.6k (+2) | [Repo](https://github.com/neilotoole/sq), [Website](https://sq.io) |
| [sqlit](https://github.com/Maxteabag/sqlit) | A user friendly TUI for SQL databases. Written in python. Supports SQL server, Mysql, PostreSQL,… | Python | 5.1k (+15) | [Repo](https://github.com/Maxteabag/sqlit) |
| [sqlmux](https://github.com/kackerx/sqlmux) | A tmux-style terminal database client with Vim keybindings for PostgreSQL, MySQL, SqlServer, Redis,… | Go | 356 (+3) | [Repo](https://github.com/kackerx/sqlmux) |
| [squix](https://squix.eduardofuncao.com/) | A CLI tool for managing and executing SQL queries across multiple databases. Written in Go, made… | Go | 294 (+4) | [Repo](https://github.com/eduardofuncao/squix), [Website](https://squix.eduardofuncao.com/) |
| [textql](https://github.com/dinedal/textql) | Execute SQL against structured text like CSV or TSV | Go | 9.1k (+19) | [Repo](https://github.com/dinedal/textql) |

### Logs

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [goaccess](https://goaccess.io) | GoAccess is a real-time web log analyzer and interactive viewer that runs in a terminal in *nix… | C | 21.3k (+32) | [Repo](https://github.com/allinurl/goaccess), [Website](https://goaccess.io) |
| [gonzo](https://www.controltheory.com/gonzo/) | Gonzo! The Go based TUI log analysis tool | Go | 2.8k (+4) | [Repo](https://github.com/control-theory/gonzo), [Website](https://www.controltheory.com/gonzo/) |
| [hl](https://github.com/pamburus/hl) | A fast and powerful log viewer and processor that converts JSON logs or logfmt logs into a clear… | Rust | 3.4k (+28) | [Repo](https://github.com/pamburus/hl) |
| [lazyjournal](https://pkg.go.dev/github.com/Lifailon/lazyjournal) | TUI for viewing logs from journald, auditd, the file system, Docker and Podman containers, Compose… | Go | 1.5k (+4) | [Repo](https://github.com/Lifailon/lazyjournal), [Website](https://pkg.go.dev/github.com/Lifailon/lazyjournal) |
| [lnav](http://lnav.org) | Log file navigator | C++ | 10.9k (+21) | [Repo](https://github.com/tstack/lnav), [Website](http://lnav.org) |
| [nerdlog](https://dmitryfrank.com/projects/nerdlog/article) | Nerdlog: fast, remote-first, multi-host TUI log viewer with timeline histogram and no central server | Go | 1.6k (+8) | [Repo](https://github.com/dimonomid/nerdlog), [Website](https://dmitryfrank.com/projects/nerdlog/article) |
| [rhit](https://dystroy.org/rhit) | A nginx log explorer | Rust | 1k (+1) | [Repo](https://github.com/Canop/rhit), [Website](https://dystroy.org/rhit) |
| [tailspin](https://github.com/bensadeh/tailspin) | 🌀 A log file highlighter | Rust | 8.1k (+5) | [Repo](https://github.com/bensadeh/tailspin) |
| [toolong](https://www.textualize.io/) | A terminal application to view, tail, merge, and search log files (plus JSONL). | Python | 4k | [Repo](https://github.com/Textualize/toolong), [Website](https://www.textualize.io/) |
| [whyd](https://github.com/vmaltarello/whyd) | Find out why your Linux PC froze, crashed or shut down: whyd reads the journal of the previous boot… | Go | 91 (+1) | [Repo](https://github.com/vmaltarello/whyd) |

### Fun & Eye Candy

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [ascii patrol](https://ascii-patrol.com/) | Ascii Patrol is an ASCII game project. It was mainly inspired by "Moon Patrol", Msokalski favorite… | C++ | 268 | [Repo](https://github.com/msokalski/ascii-patrol), [Website](https://ascii-patrol.com/) |
| [astroterm](https://github.com/da-luce/astroterm) | A planetarium for your terminal! Explore stars, planets, constellations, and more, all rendered… | C | 2.7k (+34) | [Repo](https://github.com/da-luce/astroterm) |
| [blix8](https://github.com/AngelJumbo/blix8) | A small game console that lives in a Linux terminal. Everything is drawn with ▀, ▄ and █. | C | 3 (+3) | [Repo](https://github.com/AngelJumbo/blix8) |
| [chess-tui](https://thomas-mauran.github.io/chess-tui/) | Play chess in any terminal. Rust TUI, Stockfish, Lichess. | Rust | 1.3k (+6) | [Repo](https://github.com/thomas-mauran/chess-tui), [Website](https://thomas-mauran.github.io/chess-tui/) |
| [cmatrix](http://github.com/abishekvashok/cmatrix) | Terminal based "The Matrix" like implementation | C | 5.3k (+17) | [Repo](http://github.com/abishekvashok/cmatrix) |
| [ditto](https://github.com/arvingarciabtw/ditto) | a system-wide ascii keyboard visualizer in the terminal | Go | 132 (+2) | [Repo](https://github.com/arvingarciabtw/ditto) |
| [durdraw](http://durdraw.org) | Versatile ASCII and ANSI art editor for the Linux/Unix/macOS terminal, with animation, 256 and 16… | Python | 1.9k (+4) | [Repo](https://github.com/durdraw/durdraw), [Website](http://durdraw.org) |
| [linecast](https://github.com/ashuttl/linecast) | Weather, tides, the sun, the moon, maps, and a planetarium, in your terminal. The Old Farmer's… | Python | 735 (+18) | [Repo](https://github.com/ashuttl/linecast) |
| [mapscii](https://github.com/rastapasta/mapscii) | 🗺 MapSCII is a Braille & ASCII world map renderer for your console. | JavaScript | 9.3k (+7) | [Repo](https://github.com/rastapasta/mapscii) |
| [rust-stakeholder](https://github.com/giacomo-b/rust-stakeholder) | Generate impressive-looking terminal output to look busy when stakeholders walk by | Rust | 2.6k (+3) | [Repo](https://github.com/giacomo-b/rust-stakeholder) |
| [sl](https://github.com/mtoyoda/sl) | SL(1): Cure your bad habit of mistyping | C | 3.4k (+1) | [Repo](https://github.com/mtoyoda/sl) |
| [terminal_gameboy](https://github.com/dquigles/terminal_gameboy) | A rust, terminal-based Game Boy and Game Boy Color emulator with ASCII art and block rendering… | Rust | 85 | [Repo](https://github.com/dquigles/terminal_gameboy) |
| [terminaltexteffects](https://chrisbuilds.github.io/terminaltexteffects/) | TerminalTextEffects (TTE) is a terminal visual effects engine, application, and Python library. | Python | 4.4k (+10) | [Repo](https://github.com/ChrisBuilds/terminaltexteffects), [Website](https://chrisbuilds.github.io/terminaltexteffects/) |
| [Terrascope](https://pypi.org/project/terrascope/) | Braille-rendered terminal world map with live weather, aircraft, earthquakes, and day/night layers. | Python | 476 (+12) | [Repo](https://github.com/a-shygun/Terrascope), [Website](https://pypi.org/project/terrascope/) |
| [tetrigo](https://github.com/Broderick-Westrope/tetrigo) | Play Tetris in your terminal. | Go | 698 | [Repo](https://github.com/Broderick-Westrope/tetrigo) |
| [tetris](https://github.com/samtay/tetris) | A terminal interface for Tetris | Haskell | 1k | [Repo](https://github.com/samtay/tetris) |
| [tetro-tui](https://github.com/Strophox/tetro-tui) | A modern, highly customizable tetromino-stacking game for the terminal. | Rust | 773 | [Repo](https://github.com/Strophox/tetro-tui) |
| [ttymap](https://github.com/Kohei-Wada/ttymap) | Mapscii-inspired Terminal-native scriptable globe | Rust | 194 (+38) | [Repo](https://github.com/Kohei-Wada/ttymap) |
| [typepper](https://typepper.com) | A spicy little typing game & typing test for your terminal and browser — sprint, blitz, zen,… | Rust | 37 | [Repo](https://github.com/leodiegues/typepper), [Website](https://typepper.com) |
| [weathr](https://github.com/veirt/weathr) | a terminal weather app with ascii animation | Rust | 3.1k (+4) | [Repo](https://github.com/veirt/weathr) |

### AI

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [agent-qa](https://vostride.com) | Natural-language QA with persistent memory and evidence-gated self-improvement | TypeScript | 851 (+9) | [Repo](https://github.com/vostride/agent-qa), [Website](https://vostride.com) |
| [aichat](https://github.com/sigoden/aichat) | All-in-one LLM CLI tool with shell assistant, chat REPL, RAG, AI tools and agents, for OpenAI,… | Rust | 10.7k (+25) | [Repo](https://github.com/sigoden/aichat) |
| [aider](https://aider.chat/) | aider is AI pair programming in your terminal | Python | 50.7k (+152) | [Repo](https://github.com/Aider-AI/aider), [Website](https://aider.chat/) |
| [Backlog.md](https://backlog.md) | Backlog.md - A tool for managing project collaboration between humans and AI Agents in a git… | TypeScript | 8k (+255) | [Repo](https://github.com/MrLesk/Backlog.md), [Website](https://backlog.md) |
| [Bosun](https://yetidevworks.com/bosun) | Tmux-native orchestrator for AI agent sessions. | Rust | 50 | [Repo](https://github.com/yetidevworks/bosun), [Website](https://yetidevworks.com/bosun) |
| [claude-code](https://code.claude.com/docs/en/overview) | An agentic coding tool that lives in your terminal, understands your codebase, and helps you code… | TypeScript | 161k (+1.6k) | [Repo](https://github.com/anthropics/claude-code), [Website](https://code.claude.com/docs/en/overview) |
| [codex](https://github.com/openai/codex) | Lightweight coding agent that runs in your terminal | Rust | 141k (+1.9k) | [Repo](https://github.com/openai/codex) |
| [crush](https://github.com/charmbracelet/crush) | Glamourous agentic coding for all 💘 | Go | 29.9k (+166) | [Repo](https://github.com/charmbracelet/crush) |
| [elia](https://github.com/darrenburns/elia) | A snappy, keyboard-centric terminal user interface for interacting with large language models. Chat… | Python | 2.5k | [Repo](https://github.com/darrenburns/elia) |
| [herdr](https://herdr.dev) | agent multiplexer that lives in your terminal. | Rust | 57.2k (+1.3k) | [Repo](https://github.com/ogulcancelik/herdr), [Website](https://herdr.dev) |
| [lazyskills](https://lazyskills.sh) | mission control for agent skills | Go | 346 (+3) | [Repo](https://github.com/alvinunreal/lazyskills), [Website](https://lazyskills.sh) |
| [llmfit](https://github.com/AlexsJones/llmfit) | Hundreds of models & providers. One command to find what runs on your hardware. | Rust | 42.6k (+1k) | [Repo](https://github.com/AlexsJones/llmfit) |
| [mistral-vibe](https://github.com/mistralai/mistral-vibe) | Minimal CLI coding agent by Mistral | Python | 5.9k (+213) | [Repo](https://github.com/mistralai/mistral-vibe) |
| [ollama](https://ollama.com) | Get up and running with Kimi, GLM, MiniMax, DeepSeek, gpt-oss, Qwen, Gemma and other models. | Go | 192k (+1.5k) | [Repo](https://github.com/ollama/ollama), [Website](https://ollama.com) |
| [Open Max](https://useopenmax.dev/) | A Rust terminal coding agent that can write its own tools. | Rust | 7 | [Repo](https://github.com/Max17190/open-max), [Website](https://useopenmax.dev/) |
| [openclaw](https://openclaw.ai) | The AI that really does things. Any OS. Any Platform. The lobster way. 🦞 | TypeScript | 397k (+857) | [Repo](https://github.com/openclaw/openclaw), [Website](https://openclaw.ai) |
| [opencode](https://opencode.ai) | The open source coding agent. | TypeScript | 239k (+4.5k) | [Repo](https://github.com/anomalyco/opencode), [Website](https://opencode.ai) |
| [oterm](https://ggozad.github.io/oterm/) | the terminal client for LLMs | Python | 2.5k (+2) | [Repo](https://github.com/ggozad/oterm), [Website](https://ggozad.github.io/oterm/) |
| [ralph-tui](https://ralph-tui.com) | Terminal UI that runs AI coding agents in an autonomous loop through task lists with live… | TypeScript | 2.5k | [Repo](https://github.com/subsy/ralph-tui), [Website](https://ralph-tui.com) |
| [tgpt](https://github.com/aandrew-me/tgpt) | AI in your terminal for free | Go | 3.3k (+4) | [Repo](https://github.com/aandrew-me/tgpt) |
| [ycrawl](https://yetidevworks.com/ycrawl) | Fetch a web page, get clean markdown, with honest verdicts when a page is blocked. | Rust | 4 | [Repo](https://github.com/yetidevworks/ycrawl), [Website](https://yetidevworks.com/ycrawl) |
| [yylo](https://yylo.dev) | A command-line orchestrator for coding agents, repeatable workflows, and receipt-backed repository… | Python | 70 (+1) | [Repo](https://github.com/yylo-dev/yylo), [Website](https://yylo.dev) |

### Utilities & Other

| Name | Description | Language | ⭐ Stars | Links |
|------|-------------|----------|---------|-------|
| [Almari](https://github.com/Snehishere/Almari) | One inventory for every Linux app — discover, inspect, and safely uninstall packages from 16… | Rust | 18 (+18) | [Repo](https://github.com/Snehishere/Almari) |
| [bluetui](https://github.com/pythops/bluetui) | 🛜 TUI for managing bluetooth on Linux | Rust | 3.1k (+10) | [Repo](https://github.com/pythops/bluetui) |
| [caligula](https://github.com/ifd3f/caligula) | A user-friendly, lightweight TUI for disk imaging | Rust | 2.5k (+14) | [Repo](https://github.com/ifd3f/caligula) |
| [eget](https://github.com/zyedidia/eget) | Easily install prebuilt binaries from GitHub. | Go | 2.1k (+4) | [Repo](https://github.com/zyedidia/eget) |
| [fnt](https://github.com/alexmyczko/fnt) | apt for fonts, the missing font manager for macOS/linux | Shell | 674 (+3) | [Repo](https://github.com/alexmyczko/fnt) |
| [miru](https://blog.vaishnavs.is-a.dev/miru/) | Zooming daemon for wayland | C | 16 | [Repo](https://codeberg.org/Vaishnav-Sabari-Girish/miru), [Website](https://blog.vaishnavs.is-a.dev/miru/) |
| [moji](https://moji.micr.dev/docs) | find and download fonts from the terminal | Go | 266 (+1) | [Repo](https://github.com/Microck/moji), [Website](https://moji.micr.dev/docs) |
| [Mole](https://mole.fit) | 🐹 Open-source Mac and PC cleaner. Keep your machine clean, light, and running like new. Fast CLI,… | Shell | 79.6k (+1.2k) | [Repo](https://github.com/tw93/mole), [Website](https://mole.fit) |
| [mop](https://github.com/mop-tracker/mop) | Stock market tracker for hackers. | Go | 2.2k | [Repo](https://github.com/mop-tracker/mop) |
| [pastel](https://github.com/sharkdp/pastel) | A command-line tool to generate, analyze, convert and manipulate colors | Rust | 6.7k (+16) | [Repo](https://github.com/sharkdp/pastel) |
| [sauva](https://lusingander.github.io/sauva/) | Terminal Unicode Explorer 🪄 | Rust | 115 (+4) | [Repo](https://github.com/lusingander/sauva), [Website](https://lusingander.github.io/sauva/) |
| [Surge](https://surgedm.github.io) | Blazing fast TUI download manager built in Go for power users | Go | 3.7k (+22) | [Repo](https://github.com/SurgeDM/Surge), [Website](https://surgedm.github.io) |
| [topgrade](https://github.com/topgrade-rs/topgrade) | Upgrade all the things | Rust | 5k (+53) | [Repo](https://github.com/topgrade-rs/topgrade) |
| [zerobrew](https://github.com/zerobrewhq/zerobrew) | An up to 10x faster Homebrew client | Rust | 8.3k (+11) | [Repo](https://github.com/zerobrewhq/zerobrew) |

<!-- TOOLS:END -->

## Contributing

Know a great terminal tool that's missing? Submit it through the site — no need to edit this file:

1. Open **[cli.masoko.net/submit](https://cli.masoko.net/submit)** and sign in with GitHub.
2. Fill in the tool's details (its repository needs at least 10 stars), including links to a logo and a screenshot or demo — a pull request to this repository is opened automatically.
3. Once merged, the site and this README update themselves.

You can also suggest edits to existing listings straight from each tool's page on the site.

> [!NOTE]
> Everything between the markers above is auto-generated from the tool files in
> `frontend/src/content/tools/` by a GitHub Action. Manual edits to the tables
> will be overwritten on the next update.

## License

[MIT](LICENSE) — tool names, descriptions and logos belong to their respective authors.
