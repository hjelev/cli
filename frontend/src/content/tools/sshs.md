---
name: sshs
category: SSH & Remote Access
short_description: Terminal user interface for SSH
description: >-
  Terminal user interface written in Rust for browsing, searching, and
  connecting to SSH hosts.

  Reads entries directly from ~/.ssh/config (or a custom config file) and
  launches your system ssh client.

  Distributed across major package managers (Homebrew, Cargo, Nix, .deb, and
  prebuilt binaries).
repository_url: https://github.com/quantumsheep/sshs
author: Nathanael Demacon
license: MIT
language: Rust
installation:
  - method: brew
    command: brew install sshs
  - method: pacman
    command: pacman -S sshs
  - method: apk
    command: apk add sshs
  - method: pkgin
    command: pkgin install sshs
  - method: cargo
    command: cargo install --git https://github.com/quantumsheep/sshs
platforms:
  - Linux
  - macOS
tags:
  - tui
  - ssh
  - cli
  - command-line-tool
  - connection-manager
media: https://cli.masoko.net/uploads/sshs/media.gif
logo: https://avatars.githubusercontent.com/u/7271496?v=4
updated: '2026-12-29'
repo_stars: 1665
repo_stars_recent: 3
repo_updated: "2026-08-29"
repo_created: "2022-01-31"
repo_release: "4.8.0"
repo_release_date: "2026-08-28"
comments: []
---
