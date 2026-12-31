---
name: fclones
category: File Management
short_description: Efficient Duplicate File Finder
description: >-
  fclones is a command-line duplicate-file finder that scans directories, stdin
  lists or multiple roots to locate identical, over-replicated, under-replicated
  or unique files, helping you eliminate unnecessary copies.


  The group command prints duplicate groups in text, CSV or JSON, the link
  command replaces redundant files with soft, hard or reflink copies, and the
  remove command deletes or moves selected duplicates based on path or name
  patterns.


  Its Rust implementation automatically tunes parallelism and I/O strategy for
  SSD or HDD devices, offers persistent hash caching, and provides
  shell-completion scripts for Bash, Zsh, Fish, Elvish and PowerShell.
repository_url: https://github.com/pkolaczk/fclones
author: pkolaczk
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install fclones
  - method: aur
    command: yay -S fclones
  - method: apk
    command: apk add fclones
  - method: nix
    command: nix-env -iA fclones
  - method: brew
    command: brew install fclones
  - method: port
    command: sudo port install fclones
  - method: scoop
    command: scoop install fclones
  - method: eget
    command: eget pkolaczk/fclones
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - duplicate-finder
media: https://www.linuxlinks.com/wp-content/uploads/2024/12/fclones-commands.png
logo: https://avatars.githubusercontent.com/u/1352795?v=4
updated: '2026-12-16'
repo_stars: 3055
repo_stars_recent: 12
repo_updated: "2025-03-03"
repo_created: "2020-06-06"
repo_release: "v0.35.0"
repo_release_date: "2025-03-03"
---
