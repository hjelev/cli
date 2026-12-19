---
name: tuicr
category: Development Tools
short_description: a code review TUI with vim keybindings
description: >-
  tuicr is a terminal-based code-review interface that displays diffs from Git,
  Mercurial or jj repositories and lets you add inline comments before posting
  them to supported forges.


  The TUI provides vim-style navigation (j/k, { / }), line- and range-comment
  commands (c, v, s), and a :submit command that pushes the review to GitHub,
  GitLab, Gitea, Bitbucket, Azure DevOps or Gerrit.


  Configuration is handled via a TOML file in the user’s config directory,
  allowing theme selection, diff view mode, custom keybindings and definition of
  comment types, while the binary runs on Linux, macOS and Windows without
  additional runtimes.
repository_url: https://github.com/agavra/tuicr
website: https://tuicr.dev/
author: agavra
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install tuicr
  - method: script
    command: curl -fsSL tuicr.dev/install.sh | sh
  - method: aur
    command: yay -S tuicr-bin
  - method: nix
    command: nix run github:agavra/tuicr
  - method: brew
    command: brew install tuicr
  - method: other
    command: mise use github:agavra/tuicr
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - ai-tools
  - code-review
  - rust
  - tui
media: https://raw.githubusercontent.com/agavra/tuicr/main/public/tuicr-demo.gif
logo: https://tuicr.dev/favicon.svg
updated: '2026-12-12'
repo_stars: 3809
repo_stars_recent: 27
repo_updated: "2026-12-18"
repo_created: "2026-01-08"
repo_release: "v0.31.0"
repo_release_date: "2026-12-12"
---
