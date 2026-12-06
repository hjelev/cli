---
name: tuios
category: Shell & Terminal
short_description: >-
  A terminal window manager that knows what your agents are doing. Tiling panes,
  workspaces, sessions that survive restarts ...
description: >-
  tuios is a Go-based terminal window manager and multiplexer (using Bubble Tea
  and Lipgloss) with vim-like modal controls, workspaces, tiling layouts (BSP,
  master-stack, scrolling), and Kitty graphics passthrough.  

  A persistent daemon keeps sessions alive across disconnects and other machines
  while tracking coding agent states and centralizing prompts or approvals in a
  unified Inbox.  

  It includes a built-in interactive tutor (tuios tutor), a tmux shim, and
  optional builds using libghostty-vt for terminals like Ghostty, Kitty, and
  WezTerm.
repository_url: https://github.com/Gaurav-Gosain/tuios
website: https://tuios.dev
author: Gaurav-Gosain
license: MIT
language: Go
installation:
  - method: aur
    command: yay -S tuios-bin
  - method: nix
    command: nix run github:Gaurav-Gosain/tuios#tuios
  - method: brew
    command: brew install tuios
  - method: script
    command: >-
      curl -fsSL
      https://raw.githubusercontent.com/Gaurav-Gosain/tuios/main/install.sh |
      bash
  - method: go
    command: go install github.com/Gaurav-Gosain/tuios/cmd/tuios@latest
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - ai-agents
  - bubbletea
  - charm
  - claude-code
  - codex
  - coding-agents
  - developer-tools
  - go
  - golang
  - multiplexer
  - omarchy
  - ssh
  - terminal
  - terminal-emulator
  - terminal-multiplexer
  - tiling-window-manager
  - tmux-alternative
  - tui
  - window-manager
  - zellij-alternative
media: https://raw.githubusercontent.com/Gaurav-Gosain/tuios/main/assets/demo.avif
logo: https://tuios.dev/brand/mark-32.svg
updated: '2026-12-01'
repo_stars: 6907
repo_stars_recent: 36
repo_updated: "2026-12-06"
repo_created: "2025-09-06"
repo_release: "v0.13.3"
repo_release_date: "2026-11-16"
---
