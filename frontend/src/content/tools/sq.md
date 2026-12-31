---
name: sq
category: Databases & SQL
short_description: sq data wrangler
description: >-
  sq is a command-line data-wrangler that works with SQL databases and file
  formats such as CSV, Excel, and JSON, letting users explore schemas, join
  disparate sources, and load data without writing separate import scripts.


  sq inspect reveals table structures and can output machine-readable JSON or
  YAML, sq diff compares schemas or row data across sources, and sq query (using
  its SLQ language) lets users pipe results to formats like JSONL, CSV, or
  direct inserts.


  sq’s configuration supports named source handles (e.g., @dev/sales), caches
  remote file downloads, and runs on macOS, Linux, Windows, Docker, and
  Kubernetes, exposing the same commands across all platforms.
repository_url: https://github.com/neilotoole/sq
website: https://sq.io
author: neilotoole
license: MIT
language: Go
installation:
  - method: aur
    command: yay -S sq-bin
  - method: nix
    command: nix-env -iA nixpkgs.sq
  - method: brew
    command: brew install neilotoole/sq/sq
  - method: scoop
    command: scoop bucket add sq https://github.com/neilotoole/sq; scoop install sq
  - method: go
    command: go install github.com/neilotoole/sq@latest
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - csv
  - data-wrangler
  - database
  - excel
  - go
  - golang
  - jq
  - json
  - jsona
  - jsonl
  - markdown
  - mysql
  - postgres
  - sql
  - sqlserver
  - tsv
  - xlsx
  - xml
media: https://raw.githubusercontent.com/neilotoole/sq/master/site/static/images/repo/splash.png
logo: https://sq.io/favicon.ico
updated: '2026-12-27'
repo_stars: 2595
repo_stars_recent: 2
repo_updated: "2026-12-31"
repo_created: "2016-02-16"
repo_release: "v0.61.0"
repo_release_date: "2026-12-30"
---
