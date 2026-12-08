---
name: harlequin
category: Data Processing
short_description: The SQL IDE for Your Terminal.
description: >-
  Python terminal SQL IDE (harlequin) paired with the headless hsql CLI sharing
  adapters, profiles, and query execution.  

  Provides a multi-buffer query editor with autocomplete, data catalog browser,
  large results viewer, query history, data export, and plugin database adapters
  (including DuckDB, SQLite, Postgres, and MySQL).  

  Distributes as a Python package installable via uv (uv tool install
  harlequin), pipx, pip, Homebrew, Nix, and Snap across Linux, macOS, and
  Windows.
repository_url: https://github.com/tconbeer/harlequin
website: https://harlequin.sh
author: Ted Conbeer
license: MIT
language: Python
installation:
  - method: script
    command: curl -LsSf https://astral.sh/uv/install.sh | sh
  - method: uv
    command: uv tool install harlequin
  - method: pip
    command: pip install harlequin
  - method: brew
    command: brew install harlequin
  - method: powershell
    command: >-
      powershell -ExecutionPolicy ByPass -c "irm
      https://astral.sh/uv/install.ps1 | iex"
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - tui
  - sql
  - db
media: https://github.com/tconbeer/harlequin/raw/main/harlequin.svg
logo: https://fav.farm/🦆
updated: '2026-12-08'
repo_stars: 6557
repo_stars_recent: 22
repo_updated: "2026-11-30"
repo_created: "2023-05-02"
repo_release: "v2.18.0"
repo_release_date: "2026-11-25"
comments: []
---
