---
name: piero
category: File Management
short_description: A fast, powerful Windows-native terminal file manager written in C17.
description: >-
  piero is a native Windows TUI file manager written in C17. It uses native
  Windows APIs and keeps external dependencies to a minimum.


  ## Features


  - Three-pane layout and tabbed browsing

  - Customizable themes and keybindings

  - Built-in text editor with Vim and Nano keybindings

  - Image, PDF, Markdown, and CSV previews

  - ZIP, 7z, and TAR archive browsing

  - Git status and diff integration

  - Fuzzy search and recursive file search

  - Bulk renaming

  - WSL support


  piero is open source and licensed under the MIT license.


  [GitHub](https://github.com/cyan-cs/piero) |
  [Download](https://github.com/cyan-cs/piero/releases)
repository_url: https://github.com/cyan-cs/piero
author: cyan-cs
license: MIT
language: C
installation:
  - method: scoop
    command: >-
      scoop bucket add piero https://github.com/cyan-cs/piero && scoop install
      piero
platforms:
  - Windows
tags:
  - tui
  - file-manager
  - windows
  - c
  - vim
  - nano
  - git
  - wsl
media: >-
  https://github.com/cyan-cs/piero/blob/main/assets/screenshots/main.png?raw=true
updated: '2026-12-05'
---
