---
name: prettygit
category: Git
short_description: >-
  Lightweight, read-only Git TUI with interactive commit history, status and
  syntax-highlighted diffs.
description: >-
  prettygit is a read-only terminal UI for Git repositories that visualises
  commit history, working-tree status and diffs, helping users navigate large
  codebases without altering any data.


  The log view presents two-line commits grouped by day with optional graph
  lines, the status view collapses entries into Conflicted, Staged, Unstaged and
  Untracked groups, and the diff view offers unified or side-by-side layouts
  with language-aware syntax highlighting.


  Memory usage is bounded by configurable caps on Git output size, paging loads
  500 commits at a time while evicting older pages, and the binary is built in
  C17 using ncurses without any external runtime.
repository_url: https://github.com/jonathanobino/prettygit
website: https://jonathanobino.xyz/prettygit/
author: jonathanobino
license: MIT
language: C
installation:
  - method: script
    command: >-
      curl -fsSL
      https://raw.githubusercontent.com/jonathanobino/prettygit/main/install.sh
      | sh prettygit --version
platforms:
  - Linux
tags:
  - cli
  - developer-tools
  - git
  - git-diff
  - git-log
  - git-status
  - git-viewer
  - linux
  - macos
  - tui
media: >-
  https://raw.githubusercontent.com/jonathanobino/prettygit/main/docs/screenshots/prettygit-demo.gif
logo: https://jonathanobino.xyz/prettygit/mark.svg
updated: '2026-12-19'
repo_stars: 10
repo_stars_recent: 6
repo_updated: "2026-12-31"
repo_created: "2026-12-15"
repo_release: "v1.4.0"
repo_release_date: "2026-12-31"
repo_badge: true
---
