---
name: tgpt
category: AI
short_description: AI in your terminal for free
description: >-
  tgpt is a cross-platform command-line interface that lets you converse with AI
  models such as GPT-4, LLaMA, and Mixtral directly from a terminal, eliminating
  the need for a web UI.


  The tool supports provider selection via the –provider flag, streaming
  responses with the –stream option, and context-preserving conversations stored
  in a local JSON history file.


  Configuration is handled through a YAML file in ~/.config/tgpt, and the binary
  can be installed from source, package managers, or pre-built releases on
  Linux, macOS, FreeBSD, and Windows.
repository_url: https://github.com/aandrew-me/tgpt
author: aandrew-me
license: GPL-3.0
language: Go
installation:
  - method: go
    command: go install github.com/aandrew-me/tgpt/v2@latest
  - method: eget
    command: eget aandrew-me/tgpt
  - method: pacman
    command: pacman -S tgpt-bin
  - method: nix
    command: nix-env -iA tgpt
  - method: pkg
    command: pkg install tgpt
  - method: choco
    command: choco install tgpt
  - method: scoop
    command: >-
      scoop install
      https://raw.githubusercontent.com/aandrew-me/tgpt/main/tgpt.json
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - ai
  - chatbot
  - chatgpt
  - cli
  - go
  - golang
  - gpt4
  - linux
  - llama
  - macos
  - mixtral
  - terminal
  - windows
media: https://cli.masoko.net/uploads/tgpt/media.gif
logo: https://cli.masoko.net/uploads/tgpt/logo.png
updated: '2026-12-13'
repo_stars: 3315
repo_stars_recent: 2
repo_updated: "2026-12-15"
repo_created: "2023-04-17"
repo_release: "v2.17.0"
repo_release_date: "2026-12-06"
---
