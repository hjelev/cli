---
name: kb
category: Notes & Documents
short_description: A minimalist command line knowledge base manager
description: >-
  kb is a minimalist command-line knowledge-base manager that stores text-based
  notes, cheatsheets, procedures and other files, solving the problem of quickly
  locating and organizing disparate pieces of information.


  The tool provides commands such as kb list with category, tag and verbose
  filters, kb add supporting bulk directory imports and template-based creation,
  and kb grep offering regex, case-insensitive and line-display options.


  Configuration is driven by environment variables like EDITOR for editing,
  optional Bash or PowerShell aliases for shortcut commands, and a Docker
  container that mirrors host data for isolated usage.
repository_url: https://github.com/gnebbia/kb
author: gnebbia
license: GPL-3.0
language: Python
installation:
  - method: pip
    command: pip install -U kb-manager
  - method: aur
    command: yay -S kb
  - method: nix
    command: nix-env -iA kb
  - method: brew
    command: brew install gnebbia/kb/kb
  - method: port
    command: sudo port install kb
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cheatsheets
  - cli
  - knowledge
  - knowledge-base
  - methodology
  - notebook
  - notes
  - notes-management-system
  - pentest-tool
  - procedures
  - rtfm
media: https://raw.githubusercontent.com/gnebbia/kb/main/img/kb_general_demo.gif
logo: https://raw.githubusercontent.com/gnebbia/kb/main/img/kb_logo.png
updated: '2026-12-13'
repo_stars: 3433
repo_stars_recent: 0
repo_updated: "2025-06-21"
repo_created: "2020-09-12"
repo_release: "v0.1.8"
repo_release_date: "2025-06-21"
---
