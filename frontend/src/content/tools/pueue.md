---
name: pueue
category: Shell & Terminal
short_description: 🌠 Manage your shell commands.  Topics
description: >-
  Command-line task and queue manager written in Rust (pueue client and pueued
  daemon) for running long-running shell commands sequentially or in parallel.  


  Detaches tasks from any single terminal session while supporting multiple
  queues, concurrency limits, task pausing/restarting, log streaming, and
  exit-status inspection.  

  Distributes via Cargo (cargo install pueue), Homebrew, Linux package managers,
  Scoop, and prebuilt binaries across Linux, macOS, and Windows.
repository_url: https://github.com/Nukesor/pueue
author: Nukesor
license: Apache-2.0
language: Rust
installation:
  - method: pacman
    command: pacman -S pueue
  - method: zypper
    command: zypper install pueue
  - method: apk
    command: apk add pueue
  - method: nix
    command: nix-env -iA pueue
  - method: emerge
    command: emerge -Ai pueue
  - method: brew
    command: brew install pueue
  - method: port
    command: sudo port install pueue
  - method: pkg
    command: pkg install pueue
  - method: scoop
    command: scoop install pueue
  - method: cargo
    command: cargo install --locked pueue
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - command-line
  - command-line-tool
  - daemon
  - queue-manager
  - queue-tasks
  - rust
  - shell-queue
media: https://raw.githubusercontent.com/Nukesor/images/main/pueue-v2.0.0.gif
logo: https://avatars.githubusercontent.com/u/3322822?v=4
updated: '2026-12-08'
repo_stars: 6497
repo_stars_recent: 19
repo_updated: "2026-11-18"
repo_created: "2015-09-04"
repo_release: "v4.0.5"
repo_release_date: "2026-11-18"
---
