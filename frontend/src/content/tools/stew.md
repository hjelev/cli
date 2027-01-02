---
name: stew
category: Development Tools
short_description: 🥘 An independent package manager for compiled binaries.
description: >-
  stew is a command-line package manager that installs compiled binaries from
  GitHub releases or arbitrary URLs, eliminating the need for system-wide
  package managers and sudo privileges.


  The install command fetches the latest or tagged release, the search command
  browses GitHub repositories with a terminal UI, and the config command
  launches an interactive UI to set installation paths.


  The configuration system stores stew.config.json in XDG locations, supports
  custom stewPath and stewBinPath values, and respects a GITHUB_TOKEN for
  authenticated API access.
repository_url: https://github.com/marwanhawari/stew
website: https://stew.sh
author: marwanhawari
license: MIT
language: Go
installation:
  - method: brew
    command: brew install marwanhawari/tap/stew
  - method: go
    command: go install github.com/marwanhawari/stew@latest
  - method: binary
    command: https://github.com/marwanhawari/stew/releases
platforms:
  - Linux
  - macOS
tags:
  - binaries
  - github
  - go
  - package-manager
  - releases
media: https://raw.githubusercontent.com/marwanhawari/stew/main/assets/demo.gif
logo: https://github.com/marwanhawari/stew/raw/main/assets/stew.png
updated: '2027-01-01'
repo_stars: 363
repo_stars_recent: 0
repo_updated: "2025-05-06"
repo_created: "2022-01-30"
repo_release: "v0.6.0"
repo_release_date: "2025-04-25"
---
