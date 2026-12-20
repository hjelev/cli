---
name: ttt
category: Text Editors
short_description: >-
  A terminal text editor IDE. A real alternative to VS Code, Zed, and Sublime
  that runs in your terminal. Single binary, zero config.
description: |-
  The IDE that lives in your terminal. Not a simplified terminal editor — a real
  alternative to VS Code, Zed, and Sublime that happens to run in your terminal.
  Single Go binary, zero config.
repository_url: https://github.com/eugenioenko/ttt
website: https://tttedit.dev/
author: eugenioenko
license: MIT
language: Go
installation:
  - method: brew
    command: brew install eugenioenko/ttt/ttt
  - method: script
    command: >-
      curl -sSfL
      https://raw.githubusercontent.com/eugenioenko/ttt/main/install.sh | sh
  - method: go
    command: go install github.com/eugenioenko/ttt/cmd/ttt@latest
  - method: aur
    command: yay -S ttt
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - tui
  - text-editor
  - editor
  - code-editor
  - ide
  - cli
  - go
  - lsp
  - terminal
  - terminal-emulator
  - vscode-alternative
  - developer-tools
  - git-integration
  - syntax-highlighting
  - tcell
  - diff
  - text
media: https://github.com/eugenioenko/ttt/raw/main/docs-web/public/demo/demo.gif
logo: https://cli.masoko.net/uploads/ttt/logo.svg
updated: '2026-12-19'
repo_stars: 1421
repo_stars_recent: 190
repo_updated: "2026-12-20"
repo_created: "2026-01-16"
repo_release: "v2.0.0"
repo_release_date: "2026-12-10"
comments: []
---
