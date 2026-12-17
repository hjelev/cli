---
name: ttymap
category: Utilities & Other
short_description: Mapscii-inspired Terminal-native scriptable globe
description: >-
  ttymap is a terminal-native globe that renders OpenStreetMap vector tiles as
  Unicode Braille with ANSI 256-color, providing an interactive map view that
  replaces separate GIS viewers for quick spatial reference.


  The command palette (:) launches actions, the 3D view (key 3) tilts buildings
  with and ( ) controls, and the Lua plugin runtime loads user scripts from
  ~/.config/ttymap/lua/plugin/ to extend functionality.


  The headless snapshot command (ttymap snap) outputs the current map as ANSI
  text, enabling integration with dashboards, cron jobs, or pipelines on Linux,
  macOS, and Windows via the Rust binary.
repository_url: https://github.com/Kohei-Wada/ttymap
author: Kohei-Wada
license: Apache-2.0
language: Rust
installation:
  - method: binary
    command: https://github.com/Kohei-Wada/ttymap/releases
  - method: aur
    command: yay -S ttymap
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - game
  - lua
  - map
  - openstreetmap
  - plugin-system
  - rataui
  - rust
  - tui
media: >-
  https://raw.githubusercontent.com/Kohei-Wada/ttymap/refs/heads/main/assets/ttymap-zoom-wiki.png
logo: https://avatars.githubusercontent.com/u/64008205?v=4
updated: '2026-12-12'
repo_stars: 153
repo_stars_recent: 17
repo_updated: "2026-12-17"
repo_created: "2026-04-14"
repo_release: "v0.11.1"
repo_release_date: "2026-12-17"
---
