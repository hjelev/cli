---
name: dblab
category: Databases & SQL
short_description: The database client every command line junkie deserves.
description: >-
  dblab is an interactive terminal UI client for PostgreSQL, MySQL, SQLite,
  Oracle and SQL Server that lets developers explore and manipulate databases
  without leaving the command line.


  The Vim-style query editor supports normal/insert modes, multi-query execution
  with results in separate tabs, and cell inspection via | text or | json
  panels, while connection profiles are stored securely in the OS keyring.


  The application is compiled as a single zero-dependency binary in Go, runs on
  macOS, Linux and Windows, and offers per-panel key-binding configuration and
  theme selection through a .dblab.yaml file.
repository_url: https://github.com/danvergara/dblab
website: https://dblab.app
author: danvergara
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/danvergara/dblab/cmd@latest
  - method: pacman
    command: pacman -S dblab-bin
  - method: nix
    command: nix-env -iA dblab
  - method: zypper
    command: zypper install dblab
  - method: brew
    command: brew install danvergara/tools/dblab
  - method: port
    command: sudo port install dblab
  - method: eget
    command: eget danvergara/dblab
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - client
  - developer-tools
  - development
  - golang
  - mysql
  - oracle
  - postgresql
  - sqlite
  - sqlserver
  - tui
  - tview
media: >-
  https://raw.githubusercontent.com/danvergara/dblab/main/screenshots/dblab-cover.png
logo: >-
  https://raw.githubusercontent.com/danvergara/dblab/main/assets/gopher-dblab.png
updated: '2026-12-14'
repo_stars: 3272
repo_stars_recent: 13
repo_updated: "2026-12-30"
repo_created: "2021-03-30"
repo_release: "v0.57.0"
repo_release_date: "2026-12-30"
repo_badge: true
---
