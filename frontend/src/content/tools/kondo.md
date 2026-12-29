---
name: kondo
category: File Management
short_description: Cleans dependencies and build artifacts from your projects.
description: >-
  kondo is a command-line and optional GUI utility that scans Rust, Node,
  Python, Unity and many other project directories to delete generated
  dependency folders and build artefacts, freeing disk space before backups.


  The CLI accepts multiple paths, filters projects by modification age with the
  –older flag, and offers quiet mode, symlink following, and filesystem
  restriction options, while the GUI presents a visual prompt before removal.


  Configuration is handled via command-line arguments only, the binaries are
  built in Rust and distributed for Windows, macOS and Linux, and the source can
  be compiled with Cargo following standard Rust project conventions.
repository_url: https://github.com/tbillington/kondo
author: tbillington
license: MIT
language: Rust
installation:
  - method: winget
    command: winget install kondo
  - method: brew
    command: brew install kondo
  - method: port
    command: sudo port install kondo
  - method: pacman
    command: pacman -S kondo
  - method: cargo
    command: cargo install --path kondo/kondo
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - cargo
  - cleaner
  - cli
  - command-line
  - disk-space
  - gui
  - kondo
  - linux
  - macos
  - rust
  - unity
  - unity3d
  - windows
media: https://cli.masoko.net/uploads/kondo/media.png
logo: https://fav.farm/%F0%9F%A7%B9
updated: '2026-12-27'
repo_stars: 2644
repo_stars_recent: 2
repo_updated: "2026-04-24"
repo_created: "2020-01-27"
repo_release: "v0.9"
repo_release_date: "2026-01-23"
---
