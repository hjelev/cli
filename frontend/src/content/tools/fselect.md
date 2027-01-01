---
name: fselect
category: File Management
short_description: Find files with SQL-like queries
description: >-
  fselect is a command-line utility that scans local filesystems and archives,
  letting users locate files through SQL-like queries instead of composing
  complex find or ls pipelines.


  The SELECT clause can list columns such as size, path or custom expressions,
  WHERE supports globs, regexes and metadata filters, and INTO formats like
  JSON, CSV or HTML render results directly.


  The engine integrates optional plocate or Everything indexes for accelerated
  searches and respects .gitignore, .hgignore and .dockerignore patterns when
  the gitignore flag is enabled.
repository_url: https://github.com/jhspetersson/fselect
website: https://fselect.rocks
author: jhspetersson
license: Apache-2.0
language: Rust
installation:
  - method: cargo
    command: cargo install fselect
  - method: pacman
    command: pacman -S fselect-bin
  - method: nix
    command: nix-env -iA fselect
  - method: brew
    command: brew install fselect
  - method: port
    command: sudo port install fselect
  - method: pkg
    command: pkg install fselect
  - method: scoop
    command: scoop install fselect
  - method: choco
    command: choco install fselect
  - method: winget
    command: winget install -e --id fselect.fselect
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - command-line
  - files
  - filesystem
  - find
  - hacktoberfest
  - query
  - rust
  - sql
  - sql-like
  - tool
  - utility
media: https://cli.masoko.net/uploads/fselect/media.png
logo: https://fselect.rocks/favicon.svg
updated: '2026-12-10'
repo_stars: 4498
repo_stars_recent: 11
repo_updated: "2026-12-10"
repo_created: "2018-01-26"
repo_release: "0.10.5"
repo_release_date: "2026-11-28"
---
