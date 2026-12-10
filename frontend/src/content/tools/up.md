---
name: up
category: Data Processing
short_description: Ultimate Plumber is a tool for writing Linux pipes with instant live preview
description: >-
  up (Ultimate Plumber) is a Go-based interactive terminal tool for iteratively
  building and testing shell pipelines with a live, scrollable output preview.  

  You pipe data into up, edit commands with readline-style shortcuts and custom
  shell/interpreter engines ($SHELL), and press Enter to preview results from
  grep, awk, sed, jq, or custom scripts.  

  Designed for fast command-line experimentation, it lets you scroll large
  outputs horizontally and vertically and saves the resulting pipeline to a
  script file on exit.
repository_url: https://github.com/akavel/up
author: akavel
license: Apache-2.0
language: Go
installation:
  - method: pacman
    command: pacman -S up
  - method: apk
    command: apk add up
  - method: nix
    command: nix-env -iA up
  - method: brew
    command: brew install up
  - method: port
    command: sudo port install up
  - method: pkg
    command: pkg install up
platforms:
  - Linux
  - macOS
tags:
  - instant-preview
  - linux
  - live-programming
  - pipes
  - tui
  - up
media: https://raw.githubusercontent.com/akavel/up/master/up.gif
logo: https://raw.githubusercontent.com/akavel/up/master/logo.svg
updated: '2026-11-28'
repo_stars: 8858
repo_stars_recent: 0
repo_updated: "2024-09-05"
repo_created: "2018-04-01"
repo_release: "v0.4"
repo_release_date: "2020-10-29"
---
