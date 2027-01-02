---
name: sb
category: File Management
short_description: >-
  A terminal-based file manager, with batteries included, built for speed and
  efficiency.
description: >-
  Shell Buddy (sb) is a keyboard-driven terminal file manager (TUI) written in
  Rust (ratatui + crossterm) focused on fast local navigation and CLI list/tree
  output.  

  It bundles optional integrations for previews, archives, search, remote
  mounts, age encryption, custom shortcuts, and in-TUI Git workflows (including
  AI-assisted commits).  

  Distributed under the MIT license via Cargo, Homebrew, and GitHub Releases, it
  also supports tmux/zellij splits and per-file notes.
repository_url: https://github.com/hjelev/sb
website: https://sb.masoko.net
author: Masoko
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install shell-buddy
  - method: cargo
    command: cargo binstall shell-buddy
  - method: nix
    command: nix run github:hjelev/sb
  - method: eget
    command: eget hjelev/sb --to ~/.local/bin
  - method: brew
    command: brew install hjelev/tap/sb
  - method: other
    command: mise use -g github:hjelev/sb
  - method: binary
    command: https://github.com/hjelev/sb/releases
platforms:
  - Linux
  - macOS
tags:
  - tui
  - file-manager
  - productivity
  - tui-app
  - tui-rs
  - cli-tool
  - rust
  - tui-application
media: https://github.com/hjelev/sb/raw/master/docs/images/demo.gif
logo: https://sb.masoko.net/images/favicon.png
updated: '2027-01-02'
comments: []
repo_stars: 4
repo_stars_recent: 0
repo_updated: '2027-01-02'
repo_created: '2026-04-15'
repo_release: v0.15.5
repo_release_date: '2027-01-01'
repo_badge: true
---
