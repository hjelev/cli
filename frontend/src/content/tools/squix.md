---
name: squix
category: Databases & SQL
short_description: >-
  A CLI tool for managing and executing SQL queries across multiple databases.
  Written in Go, made beautiful with BubbleTea
description: >-
  squix is a terminal-based SQL client that works with PostgreSQL, MySQL,
  SQLite, ClickHouse, DuckDB and many other databases, letting users store,
  search and execute queries from a single binary.


  The Query Stash saves and reuses queries, the interactive table viewer
  provides scrollable, editable results with vim-style navigation, and shell
  completion offers dynamic tab completion for commands, connections and saved
  queries.


  The configuration file at ~/.config/squix/config.yaml controls row limits,
  color schemes and UI options, while the tool’s Bubble Tea TUI architecture
  enables cross-platform builds and integration with AI agents via a generated
  SKILL.md.
repository_url: https://github.com/eduardofuncao/squix
website: https://squix.eduardofuncao.com/
author: eduardofuncao
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/eduardofuncao/squix/cmd/squix@latest
  - method: nix
    command: nix run github:eduardofuncao/squix
  - method: brew
    command: brew install eduardofuncao/squix/squix
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - database
  - go
  - golang
  - sql
media: https://cli.masoko.net/uploads/squix/media.png
logo: https://squix.eduardofuncao.com/logo-diamond.png
updated: '2026-12-19'
---
