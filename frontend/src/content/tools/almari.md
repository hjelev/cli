---
name: Almari
category: Utilities & Other
short_description: >-
  One inventory for every Linux app — discover, inspect, and safely uninstall
  packages from 16 sources. GNOME (GTK 4), TUI, and CLI frontends
description: >-
  Almari is a Rust-based inventory tool for Linux that discovers applications
  from sixteen package sources and provides a safe uninstall workflow for GUI,
  TUI, and CLI frontends.


  The GUI presents real icons, source badges, fuzzy search, and a dry-run
  uninstall dialog, while the TUI offers keyboard-driven list/detail panes with
  filter chips and the CLI supplies human-readable tables, JSON output, and a
  protected-component confirmation step.


  Its core engine performs parallel, timeout-bounded discovery, four-stage
  deduplication, and a safety-first uninstall plan that verifies removal via
  provider-specific commands and optional XDG trash fallback.
repository_url: https://github.com/Snehishere/Almari
author: Snehishere
license: MIT
language: Rust
installation:
  - method: script
    command: >-
      curl -fsSL
      https://raw.githubusercontent.com/Snehishere/Almari/main/install.sh | sh
  - method: binary
    command: https://github.com/Snehishere/Almari/releases
platforms:
  - Linux
tags:
  - appimage
  - cli
  - desktop-application
  - distrobox
  - flatpak
  - gnome
  - gtk4
  - libadwaita
  - linux
  - linux-desktop
  - package-manager
  - ratatui
  - rust
  - rust-app
  - snap
  - software-management
  - system-administration
  - tui
  - uninstaller
  - xdg
media: https://cli.masoko.net/uploads/almari/media.png
logo: https://cli.masoko.net/uploads/almari/logo.svg
updated: '2026-12-31'
repo_stars: 16
repo_stars_recent: 16
repo_updated: "2027-01-01"
repo_created: "2026-12-27"
repo_release: "v0.3.0"
repo_release_date: "2027-01-01"
---
