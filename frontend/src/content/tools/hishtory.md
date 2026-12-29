---
name: hishtory
category: Shell & Terminal
short_description: 'Your shell history: synced, queryable, and in context'
description: >-
  hishtory is a shell-history manager for bash, zsh and fish that records each
  command with its working directory, exit status and runtime, then syncs the
  enriched log across machines.


  The TUI invoked with Control-R lets you search queries and press Enter to
  paste a command, while the hishtory redact command removes entries matching a
  filter and hishtory config-set custom-columns lets you define new metadata
  columns displayed in the interface.


  All data is end-to-end encrypted and stored locally in a SQLite database; a
  Go-based backend can be self-hosted or replaced by an S3-compatible bucket for
  synchronization.
repository_url: https://github.com/ddworken/hishtory
website: https://hishtory.dev
author: ddworken
license: MIT
language: Go
installation:
  - method: eget
    command: eget ddworken/hishtory
  - method: script
    command: curl https://hishtory.dev/install.py | python3 -
platforms:
  - Linux
  - macOS
tags:
  - bash
  - cli
  - fish
  - golang
  - history
  - shell
  - zsh
media: >-
  https://raw.githubusercontent.com/ddworken/hishtory/master/backend/web/landing/www/img/demo.gif
logo: https://avatars.githubusercontent.com/u/5304541?v=4
updated: '2026-12-14'
repo_stars: 3139
repo_stars_recent: 0
repo_updated: "2026-03-18"
repo_created: "2022-01-11"
repo_release: "v0.335"
repo_release_date: "2025-02-07"
---
