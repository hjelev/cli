---
name: gobang
category: Databases & SQL
short_description: A cross-platform TUI database management tool written in Rust
description: >-
  gobang is a cross-platform terminal UI database manager written in Rust that
  connects to MySQL, PostgreSQL and SQLite instances, providing a single screen
  for browsing tables and schemas.


  The interface offers keyboard-only navigation with h/j/k/l scrolling, tab
  switching between records, columns, constraints, foreign keys and indexes, and
  a filter command invoked by / for quick data narrowing.


  Configuration is handled via a per-OS TOML file located in the user’s config
  directory, where multiple connection blocks can be defined and the tool reads
  this file at startup.
repository_url: https://github.com/TaKO8Ki/gobang
author: TaKO8Ki
license: MIT
language: Rust
installation:
  - method: pacman
    command: pacman -S gobang-bin
  - method: apk
    command: apk add gobang
  - method: brew
    command: brew install tako8ki/tap/gobang
  - method: pkg
    command: pkg install gobang
  - method: scoop
    command: scoop install gobang
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - database
  - rust
  - sql
  - terminal
  - tui
media: https://raw.githubusercontent.com/TaKO8Ki/gobang/main/resources/gobang.gif
logo: https://cli.masoko.net/uploads/gobang/logo.png
updated: '2026-12-13'
repo_stars: 3326
repo_stars_recent: 0
repo_updated: "2023-11-10"
repo_created: "2021-06-12"
repo_release: "v0.1.0-alpha.5"
repo_release_date: "2021-09-15"
---
