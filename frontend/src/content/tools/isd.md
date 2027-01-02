---
name: isd
category: DevOps & Cloud
short_description: isd (interactive systemd) – a better way to work with systemd units
description: >-
  isd is a terminal user interface for interacting with systemd units on Linux,
  letting users manage both system and user services without typing repetitive
  systemctl commands.


  Fuzzy search lets operators locate units instantly, auto-refreshing previews
  display unit status in real time, and a command palette provides shortcuts for
  opening logs in a pager or editing unit files.


  A YAML configuration file with auto-completion governs keybindings, theme
  selection, and optional input caching, while the TUI automatically rescales to
  the terminal size and handles sudo prefixes when needed.
repository_url: https://github.com/kainctl/isd
website: https://kainctl.github.io/isd/
author: kainctl
license: Other
language: Python
installation:
  - method: binary
    command: https://github.com/kainctl/isd/releases/latest
  - method: uv
    command: uv tool install --python=3.12 git+https://github.com/isd-project/isd
  - method: nix
    command: nix run github:isd-project/isd
  - method: eget
    command: eget isd-project/isd
platforms:
  - Linux
  - macOS
tags:
  - cli
  - systemctl
  - systemd
  - textual
  - tui
logo: https://raw.githubusercontent.com/kainctl/isd/main/share/icons/hicolor/512x512/apps/isd.png
updated: '2027-01-01'
repo_stars: 2171
repo_stars_recent: 0
repo_updated: "2026-10-31"
repo_created: "2025-01-16"
repo_release: "v0.6.3"
repo_release_date: "2026-10-31"
---
