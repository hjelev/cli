---
name: caligula
category: Utilities & Other
short_description: A user-friendly, lightweight TUI for disk imaging
description: >-
  Caligula is a terminal user interface for disk imaging that works with raw and
  compressed image files, providing a safer alternative to low-level tools like
  dd for writing to removable media.


  The burn command displays cool graphs of write speed, lists attached disks
  with size and model details, and validates input files against hashes such as
  md5, sha1, and sha256 before proceeding.


  Its configuration supports automatic sudo/doas escalation, interactive
  confirmation dialogs, and verification of the written disk, all packaged in a
  statically linked binary under 5 MB for Linux x86_64 and aarch64.
repository_url: https://github.com/ifd3f/caligula
author: ifd3f
license: GPL-3.0
language: Rust
installation:
  - method: cargo
    command: cargo install caligula
  - method: aur
    command: yay -S caligula-bin
  - method: nix
    command: nix-env -iA nixpkgs.caligula
platforms:
  - Linux
  - macOS
tags:
  - disk-image
  - rust
  - tui
media: https://raw.githubusercontent.com/ifd3f/caligula/main/images/caligula.png
logo: https://avatars.githubusercontent.com/u/7308591?v=4
updated: '2026-12-27'
repo_stars: 2519
repo_stars_recent: 12
repo_updated: "2026-12-17"
repo_created: "2023-03-01"
repo_release: "v0.5.0"
repo_release_date: "2026-05-21"
---
