---
name: octosql
category: Databases & SQL
short_description: >-
  OctoSQL is a query tool that allows you to join, analyse and transform data
  from multiple databases and file formats using SQL.
description: >-
  Cross-source SQL querying: Queries, joins, analyzes, and transforms data
  across files (JSON, CSV, TSV, Parquet, lines, stdin) and external databases
  via plugins using SQL.  

  Dataflow engine and outputs: Runs as a CLI query tool and extensible dataflow
  engine supporting live/batch tables, CSV, and native stream outputs with union
  type checking.  

  Go and MPL-2.0: Built in Go and licensed under MPL-2.0 with Homebrew, Nix,
  binary, and source installation options.
repository_url: https://github.com/cube2222/octosql
author: cube2222
license: MPL-2.0
language: Go
installation:
  - method: pacman
    command: pacman -S ocotsql-bin
  - method: nix
    command: nix-env -iA nixpkgs.octosql
  - method: brew
    command: brew install cube2222/octosql/octosql
  - method: port
    command: sudo port install octosql
  - method: pkg
    command: pkg install databases/octosql
  - method: scoop
    command: scoop install octosql
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - csv
  - data-analysis
  - go
  - golang
  - json
  - mysql
  - nosql
  - postgresql
  - query
  - query-engine
  - redis
  - sql
media: >-
  https://raw.githubusercontent.com/cube2222/octosql/main/images/octosql-demo.gif
logo: https://raw.githubusercontent.com/cube2222/octosql/main/images/logo.png
updated: '2026-12-10'
repo_stars: 5277
repo_stars_recent: 0
repo_updated: "2024-05-26"
repo_created: "2019-03-03"
repo_release: "v0.13.0"
repo_release_date: "2024-05-11"
---
