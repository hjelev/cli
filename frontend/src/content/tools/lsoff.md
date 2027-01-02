---
name: lsoff
category: Networking
short_description: CLI / TUI that lists listening TCP/UDP ports
description: >-
  CLI / TUI that lists listening TCP/UDP ports on Windows, Linux, and macOS.


  Think of it as a port-focused lsof: quickly see who is holding a port, then
  kill the process if you need to.
repository_url: https://github.com/yutat23/lsoff
author: yutat23
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/yutat23/lsoff@latest
  - method: winget
    command: winget install yutat23.lsoff
  - method: brew
    command: brew install lsoff
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - go
  - linux
  - lsof
  - macos
  - tui
  - windows
media: https://raw.githubusercontent.com/yutat23/lsoff/main/docs/lsoff.gif
logo: https://avatars.githubusercontent.com/u/45997563?v=4
updated: '2027-01-01'
repo_stars: 301
repo_stars_recent: 14
repo_updated: "2026-12-31"
repo_created: "2026-08-14"
repo_release: "v0.1.8"
repo_release_date: "2026-12-28"
repo_badge: true
comments: []
---
