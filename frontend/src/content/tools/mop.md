---
name: mop
category: Utilities & Other
short_description: Stock market tracker for hackers.
description: >-
  mop is a terminal-based stock market tracker that queries cryptocurrency and
  equity exchanges, letting hackers monitor live quotes without leaving the
  command line.


  The interface lets users add or remove tickers with ‘+’/‘-’, apply real-time
  expression-based filters via the ‘f’ command, and pause updates using ‘p’,
  while column sorting and grouping are controlled by ‘o’ and ‘g’.


  Configuration is persisted in a ~/.moprc profile where refresh intervals, row
  shading and custom ticker lists can be defined, and the tool is built in Go
  for cross-platform execution.
repository_url: https://github.com/mop-tracker/mop
author: mop-tracker
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/mop-tracker/mop/cmd/mop@latest
  - method: port
    command: sudo port install mop
  - method: aur
    command: yay -S mop
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - bitcoin
  - cryptocurrency
  - finance
  - go
  - golang
  - stock-market
  - stocks
  - terminal
  - trading
media: https://cli.masoko.net/uploads/mop/media.png
logo: https://avatars.githubusercontent.com/u/20274285?s=200&v=4
updated: '2026-12-29'
repo_stars: 2220
repo_stars_recent: 0
repo_updated: "2026-10-22"
repo_created: "2013-08-06"
---
