---
name: rc
category: File Management
short_description: inspired by midnight commander, built with rust
description: >-
  rc is a terminal file manager written in Rust that mimics GNU Midnight
  Commander, offering a two-panel interface for navigating local directories and
  handling file operations.


  The jump-to-directory command (triggered by ‘/’) provides ranked,
  case-insensitive matches, the TAR viewer lets users preview and copy members
  of gzip or bzip2 archives without full extraction, and native filesystem
  notifications automatically refresh panels as files change.


  The architecture separates core workflows, platform integration, shell
  transport, and rendering into five Rust crates, and the tool requires Rust
  1.100+ and an ANSI-compatible terminal on Unix-like systems.
repository_url: https://github.com/hbbio/rc
author: hbbio
license: GPL-3.0
language: Rust
installation:
  - method: cargo
    command: cargo install rust-commander --version 0.4.0 --locked
platforms:
  - Linux
  - macOS
tags:
  - mc
  - Midnight Commander
media: https://raw.githubusercontent.com/hbbio/rc/main/assets/rc.png
logo: https://avatars.githubusercontent.com/u/808274?v=4
updated: '2026-12-14'
repo_stars: 36
repo_stars_recent: 5
repo_updated: "2026-12-19"
repo_created: "2026-02-24"
repo_release: "v0.4.0"
repo_release_date: "2026-12-13"
---
