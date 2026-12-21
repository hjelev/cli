---
name: Surge
category: Utilities & Other
short_description: Blazing fast TUI download manager built in Go for power users
description: >-
  Surge is a terminal-based download manager written in Go that handles
  HTTP/HTTPS files, replacing single-connection browser downloads with a
  multi-connection, parallel-chunk system for faster transfers.


  The TUI visualizes progress, speed graphs and queue management, the CLI
  provides commands such as add, pause, ls, and the headless server mode exposes
  a token-protected HTTP API for remote control and integration.


  The daemon architecture stores settings and download history in a per-user
  data directory, supports user-level systemd-style services, and can be run
  inside Docker Compose for containerised deployments.
repository_url: https://github.com/SurgeDM/Surge
website: https://surgedm.github.io
author: SurgeDM
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/SurgeDM/Surge@latest
  - method: aur
    command: yay -S surge
  - method: nix
    command: nix run github:SurgeDM/Surge
  - method: brew
    command: brew install SurgeDM/tap/surge
  - method: pkg
    command: pkg install www/surge
  - method: scoop
    command: scoop install surge
  - method: winget
    command: winget install surge-downloader.surge
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - download-manager
  - downloader
  - go
  - golang
  - hacktoberfest
  - poweruser
  - terminal
  - tui
media: https://surgedm.github.io/assets/dashboard.png
logo: https://surgedm.github.io/assets/logo_nobg.png
updated: '2026-12-12'
repo_stars: 3676
repo_stars_recent: 11
repo_updated: "2026-12-20"
repo_created: "2025-10-29"
repo_release: "v0.13.1"
repo_release_date: "2026-12-04"
---
