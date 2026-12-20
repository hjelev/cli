---
name: superfile
category: File Management
short_description: Pretty fancy and modern terminal file manager
description: >-
  Superfile is a highly customizable, modern terminal-based file manager written
  in Go that focuses on providing a visually appealing and intuitive user
  interface. 


  It features multiple interactive panels for simultaneous directory viewing,
  alongside extensive configuration options that allow users to easily
  personalize their themes and hotkeys. 


  The project is open-source, actively maintained on GitHub, and designed to be
  compatible with Linux, macOS, and Windows operating systems.
repository_url: https://github.com/yorukot/superfile
website: https://superfile.dev
author: yorukot
license: MIT
language: Go
installation:
  - method: winget
    command: winget install --id yorukot.superfile
  - method: script
    command: bash -c "$(curl -sLo- https://superfile.dev/install.sh)"
  - method: scoop
    command: scoop install superfile
  - method: powershell
    command: >-
      powershell -ExecutionPolicy Bypass -Command "Invoke-Expression
      ((New-Object
      System.Net.WebClient).DownloadString('https://superfile.dev/install.ps1'))"
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - tui
  - file-manager
  - preview
  - bubbletea
  - cli
  - filesystem
  - go
  - linux-app
  - terminal-app
  - terminal-based
media: https://raw.githubusercontent.com/yorukot/superfile/main/asset/readme/demo.gif
logo: https://superfile.dev/logo.svg
updated: '2026-12-19'
repo_stars: 24269
repo_stars_recent: 104
repo_updated: "2026-12-07"
repo_created: "2024-03-19"
repo_release: "v1.6.1"
repo_release_date: "2026-11-20"
comments: []
---
