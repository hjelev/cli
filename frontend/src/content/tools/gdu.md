---
name: gdu
category: File Management
short_description: Fast disk usage analyzer with console interface written in Go
description: >-
  gdu is a fast, interactive, disk usage analyzer for the terminal written in
  Go, specifically optimized for scanning SSDs in parallel.  

  It provides a user-friendly interface that allows you to navigate file
  systems, sort by size, and delete files or directories directly while
  visualizing usage.  

  The tool is designed for high performance, offering deep insights into disk
  consumption with keyboard-driven controls and minimal resource overhead.
repository_url: https://github.com/dundee/gdu
author: dundee
license: MIT
language: Go
installation:
  - method: brew
    command: brew install gdu
  - method: pacman
    command: sudo pacman -S gdu
  - method: go
    command: go install github.com/dundee/gdu/v5/cmd/gdu@latest
platforms:
  - Linux
  - macOS
tags:
  - cli
  - disk-usage
  - filesystem
  - hacktoberfest
media: https://asciinema.org/a/382738
logo: https://raw.githubusercontent.com/dundee/gdu/main/gdu.png
updated: '2026-11-24'
repo_stars: 6247
repo_stars_recent: 32
repo_updated: "2026-12-05"
repo_created: "2018-02-24"
repo_release: "v5.39.0"
repo_release_date: "2026-11-06"
comments: []
---
