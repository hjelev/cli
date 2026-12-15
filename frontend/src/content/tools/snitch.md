---
name: snitch
category: Networking
short_description: a prettier way to inspect network connections
description: >-
  snitch is a terminal UI tool that visualises Linux and macOS network sockets,
  replacing raw ss or netstat output with a cleaner, interactive presentation of
  connections.


  The interactive tui (snitch top) offers live-updating lists with keybindings
  for navigation, filtering and process watching, while the ls command produces
  styled tables, JSON, CSV or plain parsable output, and the watch command
  streams JSON frames at configurable intervals.


  A TOML configuration file controls defaults such as theme, DNS caching and
  numeric mode, and environment variables can override these settings, with
  state persistence stored under XDG_STATE_HOME for restored tui views.
repository_url: https://github.com/karol-broda/snitch
author: karol-broda
license: MIT
language: Go
installation:
  - method: aur
    command: yay -S snitch-bin
  - method: nix
    command: nix-env -iA nixpkgs.snitch
  - method: brew
    command: brew install snitch
  - method: go
    command: go install github.com/karol-broda/snitch@latest
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - sysadmin
  - monitoring
  - processes
media: https://raw.githubusercontent.com/karol-broda/snitch/master/demo/demo.gif
logo: https://avatars.githubusercontent.com/u/122811026?v=4
updated: '2026-12-13'
repo_stars: 3550
repo_stars_recent: 2
repo_updated: "2026-06-11"
repo_created: "2025-08-27"
repo_release: "v0.2.2"
repo_release_date: "2025-12-29"
---
