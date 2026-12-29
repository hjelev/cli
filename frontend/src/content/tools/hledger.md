---
name: hledger
category: Productivity
short_description: >-
  Robust, fast, intuitive plain text accounting tool with CLI, TUI and web
  interfaces.
description: >-
  hledger is a plain-text double-entry accounting system that works with journal
  files to let individuals and organizations track finances, investments, time,
  and inventory in a version-controlled, cross-platform format.


  The CLI can generate balance sheets, income statements, and monthly reports,
  the TUI provides interactive navigation of accounts and transaction listings,
  and the web interface exports data as HTML, JSON, or SQL for further analysis.


  Configuration is driven by a YAML file that defines account hierarchies,
  currency formats, and custom scripts, while the Haskell codebase ensures
  precise calculations up to 255 decimal places on Windows, macOS, and Linux.
repository_url: https://github.com/hledgerorg/hledger
website: https://hledger.org
author: hledgerorg
license: GPL-3.0
language: Haskell
installation:
  - method: apt
    command: sudo apt install hledger
  - method: dnf
    command: sudo dnf install hledger
  - method: pacman
    command: pacman -Sy hledger
  - method: pkg
    command: pkg install hledger
  - method: nix
    command: nix-shell -p hledger
  - method: brew
    command: brew install hledger
  - method: pkg
    command: pkg install hs-hledger
  - method: winget
    command: winget install simonmichael.hledger
  - method: choco
    command: choco install hledger -y
  - method: scoop
    command: scoop install hledger
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - accounting
  - command-line-tool
  - console-application
  - finance
  - haskell
  - haskell-applications
  - hledger
  - ledger
  - plaintext
  - plaintextaccounting
  - tui
  - web-application
media: https://hledger.org/images/coins2-248.png
logo: https://hledger.org/images/coins2-248.png
updated: '2026-12-10'
repo_stars: 4883
repo_stars_recent: 21
repo_updated: "2026-12-29"
repo_created: "2013-04-08"
repo_release: "2.0.3"
repo_release_date: "2026-12-27"
---
