---
name: kmon
category: System Monitoring
short_description: Linux Kernel Manager and Activity Monitor 🐧💻
description: >-
  kmon is a terminal-based Linux kernel manager and activity monitor that works
  with loadable kernel modules and the kernel’s message ring buffer,
  consolidating module handling and real-time logging in one view.


  The interface lets users load, unload and blacklist modules with the [+] and
  [-] keys, sort the module list by name, size or dependencies via the sort
  command, and scroll or search kernel activities using regular expressions.


  The application is written in Rust, renders its UI with Ratatui and termion,
  and supports configurable accent and main colors, tick rate adjustments, and
  Unicode symbols for block titles.
repository_url: https://github.com/orhun/kmon
website: https://kmon.cli.rs
author: orhun
license: GPL-3.0
language: Rust
installation:
  - method: cargo
    command: cargo install kmon
  - method: apt
    command: apt-get install kmon
  - method: pacman
    command: pacman -S kmon
  - method: zypper
    command: zypper install kmon
  - method: apk
    command: apk add kmon
  - method: nix
    command: nix-env -iA kmon
  - method: eget
    command: eget orhun/kmon
platforms:
  - Linux
tags:
  - hacktoberfest
  - kernel-activities
  - kernel-information
  - kernel-modules
  - kmon
  - linux
  - linux-kernel
  - management
  - monitoring
  - tui
media: https://cli.masoko.net/uploads/kmon/media.gif
logo: https://cli.masoko.net/uploads/kmon/logo.png
updated: '2026-12-16'
repo_stars: 2975
repo_stars_recent: 3
repo_updated: "2026-12-05"
repo_created: "2019-11-05"
repo_release: "v1.7.1"
repo_release_date: "2024-12-15"
---
