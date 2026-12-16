---
name: terminaltexteffects
category: Utilities & Other
short_description: >-
  TerminalTextEffects (TTE) is a terminal visual effects engine, application,
  and Python library.
description: >-
  terminaltexteffects is a terminal visual-effects engine that can be installed
  as a standalone application or imported as a Python library, enabling animated
  transformations of streamed or static text in any ANSI-compatible terminal.


  tte beams applies a moving beam effect to piped input, tte --random-effect
  selects a random built-in animation with optional seeding, and the library’s
  Rain effect yields frame strings that can be streamed via the
  terminal_output() context manager.


  The configuration system automatically exposes typed effect parameters as CLI
  arguments, supports custom effect plugins placed in the user’s XDG
  configuration directory, and records rendered animations for later replay
  without re-rendering.
repository_url: https://github.com/ChrisBuilds/terminaltexteffects
website: https://chrisbuilds.github.io/terminaltexteffects/
author: ChrisBuilds
license: MIT
language: Python
installation:
  - method: pip
    command: pip install terminaltexteffects
  - method: pipx
    command: pipx install terminaltexteffects
  - method: uv
    command: uv tool install terminaltexteffects
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - ascii-art
  - terminal-based
  - visual-effects
  - visualisation
media: >-
  https://chrisbuilds.github.io/terminaltexteffects/img/effects_demos/beams_demo.webp
logo: https://cli.masoko.net/uploads/terminaltexteffects/logo.png
updated: '2026-12-11'
repo_stars: 4340
repo_stars_recent: 4
repo_updated: "2026-12-13"
repo_created: "2023-07-24"
repo_release: "release-0.15.0"
repo_release_date: "2026-05-10"
---
