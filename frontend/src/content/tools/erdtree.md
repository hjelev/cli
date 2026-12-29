---
name: erdtree
category: File Management
short_description: >-
  A modern, cross-platform, multi-threaded, and general purpose filesystem and
  disk-usage utility that is aware of .gitignore and hidden file
description: >-
  erdtree is a cross-platform, multi-threaded filesystem and disk-usage utility
  that traverses directories while respecting .gitignore and hidden-file rules,
  replacing ad-hoc du or find pipelines.


  The --layout option selects tree, inverted or flat visualizations, the
  --disk-usage flag switches between physical, logical, block, line or word
  metrics, and the --pattern flag enables regex or glob searches limited by
  file-type.


  Configuration is driven by a TOML file (.erdtree.toml) that can define named
  profiles, and the tool leverages Rust’s parallelism with a default of ten
  threads to speed up traversal on Unix, Linux, macOS and Windows.
repository_url: https://github.com/solidiquis/erdtree
website: https://crates.io/crates/erdtree
author: solidiquis
license: MIT
language: Rust
installation:
  - method: cargo
    command: $ cargo install erdtree
  - method: brew
    command: $ brew install erdtree
  - method: scoop
    command: $ scoop install erdtree
  - method: pkgin
    command: $ pkgin install erdtree
  - method: choco
    command: choco install et
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - cli
  - command
  - command-line
  - command-line-tool
  - du
  - dua
  - dust
  - exa
  - fd
  - find
  - ls
  - rust
  - tree
  - wc
media: https://raw.githubusercontent.com/solidiquis/erdtree/master/assets/top_showcase.png
logo: https://avatars.githubusercontent.com/u/45523555?v=4
updated: '2026-12-27'
repo_stars: 2606
repo_stars_recent: 0
repo_updated: "2024-05-19"
repo_created: "2022-05-05"
repo_release: "v3.1.2"
repo_release_date: "2023-07-02"
---
