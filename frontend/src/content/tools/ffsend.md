---
name: ffsend
category: Backup, Sync & Transfer
short_description: >-
  📬 Easily and securely share files from the command line. A fully featured
  Firefox Send client.
description: >-
  Rust CLI client for Send (originally Firefox Send) that encrypts files and
  archives client-side before uploading.Generates expiring shareable links with
  optional passwords, download limits, QR codes, and browser downloads.  

  Supports custom self-hosted Send instances, upload history management, and
  non-interactive shell scripting flags.
repository_url: https://github.com/timvisee/ffsend
website: https://gitlab.com/timvisee/ffsend
author: timvisee
license: GPL-3.0
language: Rust
installation:
  - method: snap
    command: snap install ffsend
  - method: cargo
    command: cargo install ffsend -f
  - method: dnf
    command: sudo dnf install ffsend
  - method: nix
    command: nix-env --install ffsend
  - method: brew
    command: brew install ffsend
  - method: port
    command: sudo port install ffsend
  - method: pkg
    command: pkg install ffsend
  - method: scoop
    command: scoop install ffsend
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - encryption
  - file-sharing
  - file-upload
  - firefox-send
  - rust
media: https://cli.masoko.net/uploads/ffsend/media.svg
logo: https://avatars.githubusercontent.com/u/856222?v=4
updated: '2026-12-08'
repo_stars: 7445
repo_stars_recent: 13
repo_updated: "2026-12-13"
repo_created: "2018-03-05"
repo_release: "v0.2.77"
repo_release_date: "2025-02-04"
---
