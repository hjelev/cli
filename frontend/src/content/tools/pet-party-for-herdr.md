---
name: Pet Party for Herdr
category: AI
short_description: >-
  Terminal-only Herdr TUI add-on with animated pixel pets, live tab names, agent
  log, and model slots.
description: >-
  Pet Party for Herdr is an unofficial, terminal-only add-on for Herdr TUI that
  makes multi-agent terminal workspaces easier to monitor. It animates a pixel
  pet for each local or saved-SSH agent using Kitty graphics or half-block ANSI,
  updates tab labels as agent states change, and keeps a local activity log.

  An interactive setup wizard configures recurring model slots, backup models,
  task rules, an agent completion watcher, an SSH machine health watcher, and
  user services on Linux, macOS, Windows, and WSL. Written in Python 3.10+ with
  zero external runtime dependencies and licensed under MIT.
repository_url: https://github.com/kelsierbot/pet-party-for-herdr
author: Starshade
license: MIT
language: Python
installation:
  - method: other
    command: herdr plugin install kelsierbot/pet-party-for-herdr
  - method: pipx
    command: pipx install 'git+https://github.com/kelsierbot/pet-party-for-herdr.git@v0.1.0'
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - ai
  - ai-agents
  - cli
  - herdr
  - kitty-graphics
  - pets
  - pixel-art
  - python
  - terminal
  - tui
media: https://raw.githubusercontent.com/kelsierbot/pet-party-for-herdr/main/assets/readme/pets-kitty.png
---
