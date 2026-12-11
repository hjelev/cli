---
name: sd
category: Search
short_description: Intuitive find & replace CLI (sed alternative)
description: >-
  sd (search & displace) is a fast Rust CLI find-and-replace tool designed as a
  simpler, more intuitive alternative to sed.  

  It separates search and replacement arguments with clean regex syntax
  (familiar from JavaScript and Python) plus a fixed-string mode (-F), avoiding
  slash escaping and sed quirks.  

  It streams input line by line with low memory usage by default (with -A for
  cross-line matching) and supports direct file edits or previewing changes
  (-p).
repository_url: https://github.com/chmln/sd
author: chmln
license: MIT
language: Rust
installation:
  - method: pacman
    command: pacman -S sd
  - method: dnf
    command: dnf install sd
  - method: zypper
    command: zypper install sd
  - method: apk
    command: apk install sd
  - method: brew
    command: brew install sd
  - method: port
    command: port install sd
  - method: pkg
    command: pkg install sd
  - method: scoop
    command: scoop install sd
  - method: choco
    command: choco install sd-cli
  - method: cargo
    command: cargo install sd
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - command-line
  - regex
  - rust
  - terminal
  - text-processing
logo: https://avatars.githubusercontent.com/u/11352152?v=4
updated: '2026-12-01'
repo_stars: 7621
repo_stars_recent: 117
repo_updated: "2026-02-25"
repo_created: "2018-12-23"
repo_release: "v1.1.0"
repo_release_date: "2026-02-25"
---
