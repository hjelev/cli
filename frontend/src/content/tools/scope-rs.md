---
name: scope-rs
category: Development Tools
short_description: Multiplatform Serial Monitor made in Rust
description: >-
  Scope is a multi-platform serial monitor with user-extensible features.
  Embedded and hardware work means living in a serial monitor — and most of them
  either do too little (screen, cat /dev/tty*) or lock the useful parts behind a
  paid GUI. Scope is a fast, keyboard-driven terminal serial monitor that puts
  the everyday essentials in one place: colored send/receive with timestamps,
  reusable @tags and hex input, search, session recording, auto-reconnect, an
  RTT interface for embedded targets, and Lua plugins when you need to script
  it. It runs the same on Linux, Windows, and macOS.
repository_url: https://github.com/matheuswhite/scope-rs
website: https://github.com/matheuswhite/scope-rs
author: Matheus T. dos Santos
license: Apache-2.0
language: Rust
installation:
  - method: cargo
    command: cargo install scope-monitor
  - method: other
    command: >-
      curl --proto '=https' --tlsv1.2 -LsSf
      https://github.com/matheuswhite/scope-rs/releases/latest/download/scope-monitor-installer.sh
      | sh
  - method: powershell
    command: >-
      powershell -c "irm
      https://github.com/matheuswhite/scope-rs/releases/latest/download/scope-monitor-installer.ps1
      | iex"
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - tui
  - serial-monitor
  - embedded
  - scriptable
media: https://raw.githubusercontent.com/matheuswhite/scope-rs/refs/heads/main/videos/000_hero/video.gif
logo: https://cli.masoko.net/uploads/scope-rs/logo.png
updated: '2026-12-31'
repo_stars: 85
repo_stars_recent: 0
repo_updated: "2026-12-08"
repo_created: "2023-02-15"
repo_release: "v0.7.1"
repo_release_date: "2026-12-08"
comments: []
---
