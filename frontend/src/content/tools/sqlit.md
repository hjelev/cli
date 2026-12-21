---
name: sqlit
category: Databases & SQL
short_description: >-
  A user friendly TUI for SQL databases. Written in python. Supports SQL server,
  Mysql, PostreSQL, SQLite, Turso and more.
description: >-
  Terminal SQL client: A Python TUI for connecting to and querying SQL and
  analytical databases (PostgreSQL, MySQL, SQLite, SQL Server, DuckDB, Turso,
  BigQuery, and more) with Vim keybindings, autocomplete, and query history.  


  Workflow integrations: Includes a connection manager, Docker container
  discovery, SSH tunneling, OS keyring credential storage, CLI script execution,
  and CSV/JSON output.  


  Open-source Python TUI: Licensed under MIT and installable via pipx, uv, pip,
  AUR, or Nix.
repository_url: https://github.com/Maxteabag/sqlit
author: Maxteabag
license: MIT
language: Python
installation:
  - method: pipx
    command: pipx install sqlit-tui
  - method: uv
    command: uv tool install sqlit-tui
  - method: pip
    command: pip install sqlit-tui
  - method: aur
    command: yay -S sqlit
  - method: nix
    command: nix run github:Maxteabag/sqlit
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cockroachdb
  - command-line-tool
  - duckdb
  - mariadb
  - mysql
  - oracle
  - postgresql
  - python
  - sql
  - sqlite
  - ssh
  - tui
  - turso
media: >-
  https://raw.githubusercontent.com/Maxteabag/sqlit/main/docs/demos/demo-providers.gif
logo: >-
  https://raw.githubusercontent.com/Maxteabag/sqlit/main/assets/favorites/logo_sqlit.png
updated: '2026-12-10'
repo_stars: 5040
repo_stars_recent: 13
repo_updated: "2026-11-27"
repo_created: "2025-12-13"
repo_release: "v1.7.0"
repo_release_date: "2026-11-27"
---
