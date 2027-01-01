---
name: dekit
category: Development Tools
short_description: Process manager for dev and prod
description: >-
  dekit is a process manager that runs a project's servers, databases and
  workers, handling both development and production environments, thereby
  replacing ad-hoc scripts and manual supervision of long-running tasks.


  Defining tasks in a dekit.yaml file lets you declare commands, dependencies
  and autostart flags; the dekit attach terminal UI watches logs and lets you
  control tasks interactively; built-in JavaScript scripting reacts to task
  events such as crashes and restarts.


  Support for macOS, Linux and Windows platforms, provided by a Rust-compiled
  binary, enables dekit to run as a native executable, while installation via
  curl, npm or pip offers flexible deployment options.
repository_url: https://github.com/pvolok/dekit
website: https://dekit.run/
author: pvolok
license: MIT
language: Rust
installation:
  - method: script
    command: curl -fsSL https://dekit.run/install.sh | sh
  - method: powershell
    command: irm https://dekit.run/install.ps1 | iex
  - method: npm
    command: npm install -g @dekit/cli
  - method: pip
    command: pip install dekit-cli
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - cli
  - linux
  - macos
  - rust
  - terminal
  - tui
  - windows
media: https://cli.masoko.net/uploads/dekit/media.png
logo: https://cli.masoko.net/uploads/dekit/logo.svg
updated: '2026-12-27'
repo_stars: 2867
repo_stars_recent: 5
repo_updated: "2026-12-27"
repo_created: "2021-08-30"
repo_release: "v0.12.1"
repo_release_date: "2026-12-23"
---
