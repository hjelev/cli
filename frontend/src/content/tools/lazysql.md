---
name: lazysql
category: Databases & SQL
short_description: A cross-platform TUI database management tool written in Go.
description: >-
  LazySQL is a terminal user interface for managing SQL databases across macOS,
  Windows, and Linux, offering a unified view of connections, schemas, and query
  results to replace disparate client tools.


  The SQL editor (CTRL+e) provides syntax-highlighted editing with Vim
  keybindings, tabs let users switch between multiple connections, and the
  sidebar (Backspace) displays databases and tables for quick navigation.


  Configuration is stored in a TOML file under XDG_CONFIG_HOME or
  platform-specific locations, allowing definition of connection pools,
  read-only mode, and custom commands such as SSH tunnels.
repository_url: https://github.com/jorgerojas26/lazysql
author: jorgerojas26
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/jorgerojas26/lazysql@latest
  - method: pacman
    command: pacman -S lazysql
  - method: nix
    command: nix-env -iA lazysql
  - method: brew
    command: brew install lazysql
  - method: aur
    command: paru -S lazysql
  - method: aur
    command: yay -S lazysql
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - postgresql
  - mysql
  - sqlite
  - mssql
  - clickhouse
media: https://raw.githubusercontent.com/jorgerojas26/lazysql/main/images/lazysql.png
logo: https://fav.farm/%F0%9F%97%84%EF%B8%8F
updated: '2026-12-10'
repo_stars: 4493
repo_stars_recent: 12
repo_updated: "2026-12-09"
repo_created: "2023-05-29"
repo_release: "v0.7.0"
repo_release_date: "2026-10-12"
---
