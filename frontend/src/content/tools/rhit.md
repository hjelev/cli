---
name: rhit
category: Logs
short_description: A nginx log explorer
description: >-
  rhit is a terminal-based explorer for nginx access logs that reads files from
  their default locations, including gzipped archives, and replaces manual grep
  pipelines with structured insight.


  It parses logs into formatted tables, filters hits on any field via
  command-line predicates, and generates trend analyses across time windows, all
  driven by built-in subcommands.


  Its Rust implementation processes several million log lines per second without
  creating intermediate files, keeping analysis entirely in memory.
repository_url: https://github.com/Canop/rhit
website: https://dystroy.org/rhit
author: Canop
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install rhit --locked
  - method: brew
    command: brew install rhit
  - method: pacman
    command: pacman -S rhit
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - analyzer
  - log
  - nginx
  - rust
  - trend
media: https://raw.githubusercontent.com/Canop/rhit/main/doc/intro.png
logo: https://cli.masoko.net/uploads/rhit/logo.png
updated: '2026-12-24'
repo_stars: 1009
repo_stars_recent: 1
repo_updated: "2026-12-22"
repo_created: "2021-01-20"
repo_release: "v2.1.0"
repo_release_date: "2026-12-04"
---
