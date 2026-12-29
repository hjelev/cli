---
name: pspg
category: Utilities & Other
short_description: >-
  Unix pager (with very rich functionality) designed for work with tables.
  Designed for PostgreSQL, but MySQL is supported too. Works well
description: >-
  pspg is a terminal pager specialized for tabular output, integrating with
  PostgreSQL, MySQL, SQLite, pgcli, and other SQL clients to replace the default
  less pager for database queries.


  The freeze-columns option (-c) locks the first N columns, the --sort flag
  orders rows by a numeric column, and the clipboard feature copies a selected
  range directly to the system clipboard.


  Configuration is layered through a ~/.pspgconf file, the PSPG environment
  variable, and command-line arguments, with support for custom color themes and
  mouse interaction on ncurses-compatible terminals.
repository_url: https://github.com/okbob/pspg
author: okbob
license: BSD-2-Clause
language: C
installation:
  - method: apt
    command: sudo apt-get install pspg
  - method: dnf
    command: sudo dnf install pspg
  - method: brew
    command: brew install pspg
  - method: port
    command: sudo port install pspg
  - method: pkg
    command: pkg install pspg
platforms:
  - Linux
  - macOS
tags:
  - c
  - csv-viewer
  - dbcli
  - monetdb-client
  - mysql
  - mysql-client
  - ncurses
  - nushell
  - pager
  - postgres-pager
  - postgresql
  - postgresql-client
  - psql
  - terminal
  - terminal-app
  - terminal-pager
  - tui
media: https://www.youtube.com/watch?v=JyxuEkoYDQk
logo: https://avatars.githubusercontent.com/u/546675?v=4
updated: '2026-12-27'
repo_stars: 2747
repo_stars_recent: 0
repo_updated: "2026-12-12"
repo_created: "2017-07-11"
repo_release: "5.9.2"
repo_release_date: "2026-11-29"
---
