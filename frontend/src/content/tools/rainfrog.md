---
name: rainfrog
category: Databases & SQL
short_description: 🐸 a database tool for the terminal
description: >-
  Lightweight terminal database management TUI written in Rust (ratatui)
  supporting PostgreSQL, MySQL, SQLite, DuckDB, Redshift, and Oracle.  

  Provides a SQL query editor with syntax highlighting, autocomplete, query
  history/favorites, schema/table inspection, data export, and Vim-style or
  mouse navigation.  

  Distributes via Cargo (cargo install rainfrog --locked), cargo-binstall,
  Homebrew, Nix, Conda/Pixi, Arch Linux, Termux, Docker, install script, and
  release binaries.
repository_url: https://github.com/achristmascarl/rainfrog
website: https://crates.io/crates/rainfrog
author: achristmascarl
license: MIT
language: Rust
installation:
  - method: aur
    command: paru -S rainfrog
  - method: cargo
    command: cargo install rainfrog
  - method: brew
    command: brew install rainfrog
  - method: pacman
    command: pacman -S rainfrog
  - method: pkg
    command: pkg install rust
  - method: conda
    command: conda install -c conda-forge rainfrog
  - method: script
    command: >-
      curl -LSsf
      https://raw.githubusercontent.com/achristmascarl/rainfrog/main/install.sh
      | bash
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - database-management
  - mysql
  - postgresql
  - ratatui
  - rust
  - sql
  - sqlite
  - terminal
media: https://raw.githubusercontent.com/achristmascarl/rainfrog/main/vhs/demo.gif
logo: https://fav.farm/%F0%9F%90%B8
updated: '2026-12-08'
repo_stars: 5448
repo_stars_recent: 12
repo_updated: "2026-12-01"
repo_created: "2024-05-15"
repo_release: "v0.4.7"
repo_release_date: "2026-11-11"
---
