---
name: dua-cli
category: File Management
short_description: View disk space usage and delete unwanted data, fast.
description: >-
  Rust disk space analyzer and directory usage cleaner with both a fast CLI mode
  and an interactive TUI.  

  Measures apparent or disk-allocated sizes using multi-threaded traversal,
  supports byte-format options, and lets you delete entries safely inside the
  TUI.  

  Distributes as a single binary via Cargo, Homebrew, Linux package managers,
  and release archives for Linux, macOS, and Windows.
repository_url: https://github.com/Byron/dua-cli
website: https://lib.rs/crates/dua-cli
author: Byron
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install dua-cli --no-default-features --features tui-crossplatform
  - method: pacman
    command: pacman -S dua-cli
  - method: dnf
    command: dnf install dua-cli
  - method: apk
    command: apk add dua-cli
  - method: brew
    command: brew install dua-cli
  - method: port
    command: sudo port install dua-cli
  - method: pkg
    command: pkg install dua
  - method: scoop
    command: scoop install dua
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cleaner
  - disk
  - disk-space
  - disk-space-analyzer
  - disk-usage
  - disk-usage-analyzer
  - efficient
  - fast
  - free-disk-space
  - space-use
  - terminal-based
media: https://asciinema.org/a/kDnXUOeqBxZVMoWuFNqzfpeey
logo: https://avatars.githubusercontent.com/u/63622?v=4
updated: '2026-12-08'
repo_stars: 6668
repo_stars_recent: 25
repo_updated: "2026-12-09"
repo_created: "2019-05-29"
repo_release: "v3.1.1"
repo_release_date: "2026-12-04"
---
