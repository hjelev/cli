---
name: peco
category: Search
short_description: Simplistic interactive filtering tool
description: >-
  peco is a single-binary interactive command-line filtering tool written in Go
  (inspired by percol) for narrowing down piped input in real time as you
  type.  

  It supports incremental and negative matching, multiple filter modes
  (case-insensitive, smart-case, regexp, and fuzzy), multi-line selection, and
  result freezing before printing matches to stdout.  

  It is commonly used in shell pipelines and scripts to interactively search
  logs, running processes, files, shell history, or repositories.
repository_url: https://github.com/peco/peco
author: peco
license: MIT
language: Go
installation:
  - method: apt
    command: apt-get install peco
  - method: pacman
    command: pacman -S peco
  - method: emerge
    command: emerge app-shells/peco
  - method: brew
    command: brew install peco
  - method: port
    command: sudo port install peco
  - method: pkg
    command: pkg install textproc/peco
  - method: scoop
    command: scoop install peco
  - method: choco
    command: choco install Win32 peco
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - filter
  - fuzzy-finder
  - search
  - selector
  - picker
media: https://cli.masoko.net/uploads/peco/media.gif
logo: https://avatars.githubusercontent.com/u/7938261?s=200&v=4
updated: '2026-12-01'
repo_stars: 7914
repo_stars_recent: 1
repo_updated: "2026-11-28"
repo_created: "2014-06-06"
repo_release: "v0.6.0"
repo_release_date: "2026-02-24"
---
