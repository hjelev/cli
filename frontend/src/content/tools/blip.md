---
name: blip
category: Networking
short_description: A lightweight internet speed test utility (TUI & command), written in Rust.
description: >-
  blip is a Rust-written terminal utility that measures internet latency,
  download and upload speeds, offering both an interactive TUI and a one-shot
  CLI mode for quick checks.


  The TUI displays real-time metric cards with braille-style trends, supports
  multiple color themes via the --theme flag, and records each run in a local
  SQLite history that can be queried with --history.


  The diagnostic command blip --doctor validates the runtime, terminal, TLS
  roots, DNS and SQLite integrity, while the tool can emit structured output in
  --simple, --csv or --json formats for scripting.
repository_url: https://github.com/picogeeks/blip
website: https://picogeeks.com/tools/blip/
author: picogeeks
license: MIT
language: Rust
installation:
  - method: script
    command: >-
      curl -fsSL
      https://github.com/picogeeks/blip/releases/latest/download/install.sh |
      bash
  - method: cargo
    command: cargo install --git https://github.com/picogeeks/blip
  - method: pipx
    command: pipx install blip-speedtest
  - method: brew
    command: brew install picogeeks/tap/blip
  - method: aur
    command: yay -S blip-bin
platforms:
  - Linux
  - macOS
tags:
  - cli
  - command-line
  - network-monitoring
  - ratatui
  - rust
  - speedtest
  - terminal
  - tui-app
media: https://raw.githubusercontent.com/picogeeks/blip/main/assets/demo-tui.gif
logo: https://picogeeks.com/favicon.svg
updated: '2026-12-16'
repo_stars: 545
repo_stars_recent: 495
repo_updated: "2026-12-30"
repo_created: "2026-12-02"
repo_release: "v0.12.0"
repo_release_date: "2026-12-29"
repo_badge: true
---
