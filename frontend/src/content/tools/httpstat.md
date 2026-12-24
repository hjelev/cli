---
name: httpstat
category: HTTP & API Clients
short_description: curl statistics made simple
description: >-
  Dependency-free single-file Python 3 wrapper around curl that visualizes HTTP
  request timing breakdowns (DNS, TCP, TLS, server processing, transfer).  

  Passes standard curl flags through while adding JSON/JSONL output, latency SLO
  threshold checks, result saving, and NO_COLOR support.  

  Distributes as a standalone script (httpstat.py), via pip, or via Homebrew on
  macOS.
repository_url: https://github.com/reorx/httpstat
author: reorx
license: MIT
language: Python
installation:
  - method: nix
    command: nix-env -iA httpstat
  - method: emerge
    command: emerge net-misc/httpstat
  - method: brew
    command: brew install httpstat
  - method: pkgin
    command: pkgin install httpstat
  - method: pip
    command: pip install httpstat
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - curl
  - http
  - python
  - visualization
media: https://raw.githubusercontent.com/reorx/httpstat/master/screenshot.png
logo: https://avatars.githubusercontent.com/u/405972?v=4
updated: '2026-12-08'
repo_stars: 6222
repo_stars_recent: 0
repo_updated: "2026-04-08"
repo_created: "2016-08-30"
repo_release: "1.3.0"
repo_release_date: "2020-10-15"
---
