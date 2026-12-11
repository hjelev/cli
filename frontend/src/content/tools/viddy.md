---
name: viddy
category: Shell & Terminal
short_description: 👀 A modern watch command. Time machine and pager etc.
description: >-
  Modern TUI watch replacement written in Rust that periodically runs commands
  with color output, diff highlighting, and a built-in pager.  

  Adds time-machine history scrubbing (rewind/forward through past runs), text
  search, Vim-style keybindings, execution suspension, and TOML configuration.  

  Distributes via Cargo (cargo install viddy), Homebrew (brew install viddy),
  Scoop, APT (pkg.haus), AUR, MacPorts, Alpine, asdf, and release binaries.
repository_url: https://github.com/sachaos/viddy
author: sachaos
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install viddy
  - method: aur
    command: yay -S viddy
  - method: apk
    command: apk add viddy
  - method: binary
    command: >-
      wget -O viddy.tar.gz
      https://github.com/sachaos/viddy/releases/download/v1.2.0/viddy-v1.2.0-linux-x86_64.tar.gz
      && tar xvf viddy.tar.gz && mv viddy /usr/local/bin
  - method: brew
    command: brew install viddy
  - method: port
    command: sudo port install viddy
  - method: scoop
    command: scoop install extras/viddy
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - golang
  - terminal
  - tui
  - watch
media: https://raw.githubusercontent.com/sachaos/viddy/master/images/demo.gif
logo: https://raw.githubusercontent.com/sachaos/viddy/master/images/logo.png
updated: '2026-12-08'
repo_stars: 5464
repo_stars_recent: 1
repo_updated: "2026-08-16"
repo_created: "2021-08-14"
repo_release: "v1.3.1"
repo_release_date: "2026-06-14"
---
