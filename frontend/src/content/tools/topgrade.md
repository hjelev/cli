---
name: topgrade
category: Utilities & Other
short_description: Upgrade all the things
description: >-
  Automated system updater: Detects installed package managers and tools on
  Linux, macOS, and Windows to run their upgrade commands automatically.  

  Custom & remote workflows: Supports TOML configuration (topgrade.toml), custom
  pre/during/post commands, and SSH execution across remote hosts.  

  Rust CLI utility: Written in Rust under GPL-3.0 and available via Cargo,
  Homebrew, WinGet, AUR, and GitHub releases.
repository_url: https://github.com/topgrade-rs/topgrade
author: topgrade-rs
license: GPL-3.0
language: Rust
installation:
  - method: cargo
    command: cargo install topgrade
  - method: zypper
    command: zypper install topgrade
  - method: apk
    command: apk add topgrade
  - method: nix
    command: nix-shell -p topgrade
  - method: brew
    command: brew install topgrade
  - method: port
    command: sudo port install topgrade
  - method: pkg
    command: pkg install topgrade
  - method: scoop
    command: scoop install topgrade
  - method: choco
    command: choco install topgrade
  - method: aur
    command: yay -S topgrade
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - hacktoberfest
  - linux
  - macos
  - package-management
  - package-manager
  - rust
  - unix
  - windows
media: >-
  https://raw.githubusercontent.com/topgrade-rs/topgrade/main/doc/topgrade_demo.gif
logo: >-
  https://raw.githubusercontent.com/topgrade-rs/topgrade/main/doc/topgrade_transparent.png
updated: '2026-12-10'
repo_stars: 4944
repo_stars_recent: 38
repo_updated: "2026-12-23"
repo_created: "2022-10-11"
repo_release: "v18.0.0"
repo_release_date: "2026-12-06"
---
