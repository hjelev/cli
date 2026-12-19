---
name: lychee
category: Development Tools
short_description: >-
  ⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs
  and mail addresses inside Markdown, HTML, reStructuredText ...
description: >-
  lychee is a fast, async, stream-based link checker written in Rust that scans
  Markdown, HTML, reStructuredText, websites and other file formats to locate
  broken URLs and email addresses.


  The command line interface supports recursive directory scans (lychee .),
  per-file checks (lychee README.md), and direct website validation (lychee
  https://example.com), while offering JSON output, colored progress bars, and
  quiet mode.


  Configuration is handled via a TOML file and feature flags such as email-check
  and check_example_domains, and the tool is distributed as static binaries,
  Docker images, and a library for integration in other Rust projects.
repository_url: https://github.com/lycheeverse/lychee
website: https://lychee.cli.rs
author: lycheeverse
license: Apache-2.0
language: Rust
installation:
  - method: cargo
    command: cargo install lychee
  - method: pacman
    command: pacman -S lychee
  - method: zypper
    command: zypper install lychee
  - method: apk
    command: apk add lychee
  - method: nix
    command: nix-env -iA lychee
  - method: brew
    command: brew install lychee
  - method: port
    command: sudo port install lychee
  - method: pkg
    command: pkg install lychee
  - method: scoop
    command: scoop install lychee
  - method: choco
    command: choco install lychee
  - method: winget
    command: winget install -e --id lycheeverse.lychee
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - broken-links
  - check
  - link
  - link-checker
  - link-checkers
  - link-checking
  - validator
media: >-
  https://raw.githubusercontent.com/lycheeverse/lychee/master/assets/screencast.svg
logo: https://lychee.cli.rs/favicon.svg
updated: '2026-12-11'
repo_stars: 4219
repo_stars_recent: 20
repo_updated: "2026-12-15"
repo_created: "2020-08-04"
repo_release: "lychee-v0.24.2"
repo_release_date: "2026-05-01"
---
