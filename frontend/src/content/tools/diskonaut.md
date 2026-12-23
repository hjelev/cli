---
name: diskonaut
category: File Management
short_description: Terminal disk space navigator 🔭
description: >-
  diskonaut is a terminal disk space navigator that scans a given directory
  path, builds an in-memory index, and lets users explore storage usage without
  leaving the command line.


  The treemap view visualizes folder sizes, the interactive navigation lets
  users drill into subfolders, and a delete command frees space while updating
  the session’s reclaimed-size counter.


  Cross-platform support for Linux, macOS, and Windows is provided through a
  single binary, and the tool can be installed via Cargo, system package
  managers, or prebuilt releases.
repository_url: https://github.com/imsnif/diskonaut
author: imsnif
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install diskonaut
  - method: pacman
    command: pacman -S diskonaut
  - method: apk
    command: apk add diskonaut
  - method: dnf
    command: dnf install rust-diskonaut
  - method: yum
    command: yum install diskonaut
  - method: zypper
    command: zypper install diskonaut
  - method: emerge
    command: emerge sys-fs/diskonaut
  - method: brew
    command: brew install diskonaut
  - method: port
    command: sudo port install diskonaut
  - method: pkg
    command: pkg install diskonaut
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - disk-space
  - navigator
  - terminal
  - visualization
media: https://raw.githubusercontent.com/imsnif/diskonaut/main/demo.gif
logo: https://avatars.githubusercontent.com/u/795598?v=4
updated: '2026-12-14'
repo_stars: 3170
repo_stars_recent: 0
repo_updated: "2024-03-07"
repo_created: "2020-02-22"
repo_release: "0.11.0"
repo_release_date: "2020-09-23"
---
