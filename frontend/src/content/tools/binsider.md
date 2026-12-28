---
name: binsider
category: Development Tools
short_description: Analyze ELF binaries like a boss 😼🕵️‍♂️
description: >-
  binsider is a terminal user interface for ELF binaries that consolidates
  static and dynamic inspection, string extraction, and hexdumping, replacing a
  collection of separate command-line utilities.


  The static analysis view lists sections, segments, symbols and relocations,
  the dynamic analysis mode traces system calls and signals like strace, and the
  hexdump dashboard presents byte-wise data with navigation keys.


  Configuration is handled through a Rust-based backend that reads ELF metadata
  directly, supports Linux platforms, and allows custom keybindings defined in a
  TOML file.
repository_url: https://github.com/orhun/binsider
website: https://binsider.dev/
author: orhun
license: Apache-2.0
language: Rust
installation:
  - method: cargo
    command: cargo install binsider
  - method: brew
    command: brew install binsider
  - method: pacman
    command: pacman -S binsider
  - method: nix
    command: nix-env -iA binsider
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - analysis
  - binary
  - binary-data
  - dynamic-analysis
  - elf
  - hex-editor
  - hexdump
  - linux
  - ratatui
  - reverse-engineering
  - rust
  - static-analysis
  - terminal
  - terminal-ui
  - terminal-user-interface
  - tui
media: >-
  https://raw.githubusercontent.com/orhun/binsider/main/website/src/content/assets/quickstart.gif
logo: >-
  https://raw.githubusercontent.com/orhun/binsider/main/website/src/assets/binsider-logo-dark.png#gh-dark-mode-only
updated: '2026-12-10'
repo_stars: 4559
repo_stars_recent: 10
repo_updated: "2026-12-27"
repo_created: "2023-08-14"
repo_release: "v0.3.2"
repo_release_date: "2026-02-01"
---
