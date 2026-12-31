---
name: mango-editor
category: Text Editors
short_description: >-
  Mango (mg) — fast, pure-Go terminal IDE with multi-server LSP, Magit-style
  Git, embedded PTY AI agents, Mentor Mode, floating AI Chat
description: >-
  Mango Editor (mg) is a pure-Go terminal IDE that works with source files, Git
  repositories and embedded PTY agents, solving the need for a fast,
  keyboard-first development environment without external dependencies.


  The editor provides a Magit-style Git workspace with inline blame and hunk
  staging, a multi-server LSP integration offering inlay hints and
  go-to-definition, and a floating AI Chat that can be pinned or expanded into
  full agent sessions.


  Its configuration is driven by a JSON file supporting custom keybindings,
  theme selection among twelve curated palettes, and optional Meow modal
  editing, while the static binary runs on Linux, macOS, Windows and
  Android/Termux.
repository_url: https://github.com/MarkVarga/mango-editor
website: https://markvarga.github.io/mango-editor/
author: MarkVarga
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/MarkVarga/mango-editor/cmd/mg@latest
  - method: binary
    command: https://github.com/MarkVarga/mango-editor/releases
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - ide
media: https://raw.githubusercontent.com/MarkVarga/mango-editor/main/docs/assets/demo.gif
logo: https://raw.githubusercontent.com/MarkVarga/mango-editor/main/docs/assets/logo.png
updated: '2026-12-29'
repo_stars: 13
repo_stars_recent: 2
repo_updated: "2026-12-29"
repo_created: "2026-12-04"
repo_release: "v0.14.0"
repo_release_date: "2026-12-29"
---
