---
name: jaq
category: Data Processing
short_description: A jq clone focussed on correctness, speed, and simplicity
description: >-
  jaq is a command-line JSON processor that also understands YAML, CBOR, TOML
  and XML, acting as a drop-in replacement for jq to simplify multi-format data
  extraction.


  jaq supports the same filter syntax as jq, offers a fast startup mode with the
  -n flag for null input, and provides a library crate (jaq-core) for embedding
  queries in Rust programs.


  jaq’s implementation is written in Rust, runs on any platform supported by the
  Rust toolchain, and includes a test suite of over 500 cases plus fuzz targets
  to ensure memory safety.
repository_url: https://github.com/01mf02/jaq
author: 01mf02
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install jaq
  - method: pacman
    command: pacman -S jaq
  - method: apk
    command: apk add jaq
  - method: nix
    command: nix-shell -p jaq
  - method: emerge
    command: emerge jaq
  - method: brew
    command: brew install jaq
  - method: port
    command: port install jaq
  - method: pkg
    command: pkg install jaq
  - method: scoop
    command: scoop install jaq
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - jq
  - json
  - query
  - rust
media: https://cli.masoko.net/uploads/jaq/media.jpg
logo: https://avatars.githubusercontent.com/u/864342?v=4
updated: '2026-12-12'
repo_stars: 3883
repo_stars_recent: 11
repo_updated: "2026-12-18"
repo_created: "2020-12-05"
repo_release: "v3.2.0"
repo_release_date: "2026-11-19"
---
