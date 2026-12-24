---
name: textql
category: Databases & SQL
short_description: Execute SQL against structured text like CSV or TSV
description: >-
  textql is a Go-based CLI tool that lets you run SQL queries directly against
  structured delimited text such as CSV, TSV, and piped stdin data using an
  in-memory SQLite database.  

  It automatically detects numeric and date/time values, supports JOIN queries
  across multiple files or directories, offers shorthand SQL syntax, and can
  drop you into an interactive SQLite console or save results to disk.  

  Built for quick ad-hoc querying and shell pipelines, it handles quote-escaped
  delimiters and custom input/output separators without requiring manual
  database setup first.
repository_url: https://github.com/dinedal/textql
author: dinedal
license: MIT
language: Go
installation:
  - method: apt
    command: apt install textql
  - method: aur
    command: yay -S textql
  - method: nix
    command: nix-shell -p textql
  - method: brew
    command: brew install textql
  - method: pkg
    command: pkg install textql
  - method: go
    command: go get -u github.com/dinedal/textql/...
platforms:
  - Linux
  - macOS
tags:
  - csv
  - tsv
media: https://cli.masoko.net/uploads/textql/media.gif
logo: https://avatars.githubusercontent.com/u/606028?v=4
updated: '2026-11-28'
repo_stars: 9105
repo_stars_recent: 13
repo_updated: "2026-12-21"
repo_created: "2014-02-03"
repo_release: "v2.2.0"
repo_release_date: "2026-12-21"
---
