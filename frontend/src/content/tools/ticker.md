---
name: ticker
category: Utilities & Other
short_description: >-
  Track stocks, crypto, and derivatives prices and positions in real time from
  your terminal
description: >-
  Terminal stock, cryptocurrency, and derivatives price watcher and position
  tracker written in Go.  

  Tracks live and extended-hours quotes, multi-lot cost basis, watchlists,
  groups, currency conversion, and JSON/CSV position exports from a YAML config
  or CLI flags.  

  Distributes via Homebrew, WinGet, Snap, MacPorts, Docker, and prebuilt release
  binaries across Linux, macOS, and Windows.
repository_url: https://github.com/achannarasappa/ticker
author: achannarasappa
license: GPL-3.0
language: Go
installation:
  - method: go
    command: go install github.com/achannarasappa/ticker@latest
  - method: brew
    command: brew install achannarasappa/tap/ticker
  - method: port
    command: sudo port install ticker
  - method: scoop
    command: scoop install ticker
  - method: choco
    command: choco install ticker
  - method: winget
    command: winget install -e --id achannarasappa.ticker
  - method: snap
    command: sudo snap install ticker
  - method: apk
    command: apk add ticker
  - method: pacman
    command: pacman -S ticker
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - bitcoin
  - crypto-trading
  - cryptocurrencies
  - derivatives
  - financial-markets
  - golang
  - golang-application
  - stock-market
  - stock-positions
  - stocks
  - stocks-app
  - terminal
  - terminal-app
  - ticker
  - trading
  - trading-software
  - tui
media: https://raw.githubusercontent.com/achannarasappa/ticker/master/docs/ticker.gif
logo: https://avatars.githubusercontent.com/u/1489983?v=4
updated: '2026-12-08'
repo_stars: 6284
repo_stars_recent: 3
repo_updated: "2026-06-28"
repo_created: "2021-01-24"
repo_release: "v5.3.0"
repo_release_date: "2026-06-21"
---
