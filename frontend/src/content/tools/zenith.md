---
name: zenith
category: System Monitoring
short_description: >-
  Zenith - sort of like top or htop but with zoom-able charts, CPU, GPU,
  network, and disk usage
description: >-
  Zenith is a terminal-based system monitor for Linux and macOS that visualises
  CPU, memory, network, disk and optional GPU usage, replacing separate CLI
  queries with an integrated TUI.


  The process table can be filtered, priorities changed, and signals sent, while
  charts support zooming, time-scrolling, and per-process disk usage, and a
  quick-glance view shows NIC IPs and battery status.


  Configuration is persisted in a SQLite database under the user’s home
  directory, and the application is built in Rust using ratatui, sysinfo and
  other crates, supporting optional NVIDIA GPU metrics via a compile-time
  feature.
repository_url: https://github.com/bvaisvil/zenith
author: bvaisvil
license: MIT
language: Rust
installation:
  - method: pacman
    command: pacman -S zenith
  - method: cargo
    command: cargo install --git https://github.com/bvaisvil/zenith.git
  - method: brew
    command: brew install zenith
  - method: zypper
    command: zypper in zenith
  - method: apk
    command: apk add zenith
platforms:
  - Linux
  - macOS
tags:
  - cpu
  - disk
  - linux
  - macos
  - process-monitor
  - terminal-application
  - tui
  - zenith
media: >-
  https://raw.githubusercontent.com/bvaisvil/zenith/master/assets/zenith_screenshot.png
logo: https://avatars.githubusercontent.com/u/3818351?v=4
updated: '2026-12-16'
repo_stars: 3080
repo_stars_recent: 0
repo_updated: "2026-10-01"
repo_created: "2019-09-16"
repo_release: "0.15.1"
repo_release_date: "2026-09-02"
---
