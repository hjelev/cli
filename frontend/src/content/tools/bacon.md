---
name: bacon
category: Development Tools
short_description: background code checker
description: >-
  bacon is a background code checker for Rust projects that runs alongside your
  editor, automatically notifying you of compilation warnings, errors, and test
  failures.


  The tool provides hotkey-driven job selection (c for Clippy, t for tests, d
  for documentation), supports custom jobs defined in a bacon.toml file, and
  offers shell completion for its arguments across Bash, Zsh, Fish, Elvish, and
  PowerShell.


  Its optional clipboard and sound features are toggled at compile time, and it
  can be installed via Cargo or pre-compiled binaries for macOS, Windows, and
  Linux.
repository_url: https://github.com/Canop/bacon
website: https://dystroy.org/bacon
author: Canop
license: AGPL-3.0
language: Rust
installation:
  - method: cargo
    command: cargo install --locked bacon
  - method: pacman
    command: pacman -S bacon
  - method: nix
    command: nix-env -iA bacon
  - method: brew
    command: brew install bacon
  - method: pkg
    command: pkg install devel/bacon
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cargo
  - check
  - compilation
  - rust
  - terminal
media: https://raw.githubusercontent.com/Canop/bacon/main/doc/screenshot.png
logo: https://raw.githubusercontent.com/Canop/bacon/main/img/logo-text.png
updated: '2026-12-13'
repo_stars: 3487
repo_stars_recent: 1
repo_updated: "2026-12-18"
repo_created: "2020-10-29"
repo_release: "v3.27.0"
repo_release_date: "2026-12-12"
---
