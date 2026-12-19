---
name: cointop
category: Utilities & Other
short_description: >-
  A fast and lightweight interactive terminal based UI application for tracking
  cryptocurrencies 🚀
description: >-
  cointop is an interactive terminal UI for tracking real-time cryptocurrency
  statistics, working with data from CoinGecko and CoinMarketCap to replace
  manual API queries.


  Shortcut keys provide Vim-inspired navigation, while the portfolio view
  aggregates holdings for profit-and-loss calculations and charts display price
  history and global market graphs.


  Configuration files enable custom colorschemes, key bindings, and offline
  caching, allowing the Go-based application to run continuously on Linux,
  macOS, and other supported terminals.
repository_url: https://github.com/cointop-sh/cointop
website: https://cointop.sh
author: cointop-sh
license: Apache-2.0
language: Go
installation:
  - method: pacman
    command: pacman -S cointop
  - method: go
    command: go install github.com/cointop-sh/cointop@latest
  - method: dnf
    command: sudo dnf copr enable miguelmota/cointop -y; sudo dnf install cointop
  - method: snap
    command: sudo snap install cointop --stable
  - method: brew
    command: brew install cointop
  - method: port
    command: sudo port install cointop
  - method: pkg
    command: sudo pkg install cointop
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - bitcoin
  - blockchain
  - cli
  - coin
  - coingecko
  - coinmarketcap
  - command-line
  - console
  - cryptocurrency
  - digital-currency
  - ethereum
  - go
  - golang
  - holdings
  - homebrew
  - linux
  - macos
  - monitoring
  - portfolio
  - terminal
media: https://cli.masoko.net/uploads/cointop/media.png
logo: https://cli.masoko.net/uploads/cointop/logo.png
updated: '2026-12-11'
repo_stars: 4380
repo_stars_recent: 0
repo_updated: "2024-04-07"
repo_created: "2018-03-29"
repo_release: "v1.6.10"
repo_release_date: "2021-11-07"
---
