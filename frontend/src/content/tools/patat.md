---
name: patat
category: Notes & Documents
short_description: Terminal-based presentations using Pandoc
description: >-
  patat is a terminal-based presentation engine that renders markdown,
  reStructuredText, Org-mode and other Pandoc-supported formats into ANSI
  slides, eliminating the need for graphical slide software.


  The viewer supports incremental list reveals, automatic slide reloading with
  the --watch flag, and speaker-notes display on a secondary monitor, while also
  offering syntax-highlighted code blocks and configurable transition effects.


  Configuration is performed via a YAML file or per-presentation metadata,
  allowing custom themes, 24-bit RGB colors, line-wrapping, margins and
  auto-advance timing, and the tool runs on any ANSI-compatible terminal.
repository_url: https://github.com/jaspervdj/patat
author: jaspervdj
license: GPL-2.0
language: Haskell
installation:
  - method: apt
    command: apt install patat
  - method: aur
    command: yay -S patat-bin
  - method: dnf
    command: dnf install patat
  - method: zypper
    command: zypper in patat
  - method: apk
    command: apk add patat
  - method: brew
    command: brew install nicholasdille/tap/patat-bin
platforms:
  - Linux
  - macOS
tags:
  - haskell
  - markdown
  - pandoc
  - presentation
  - slides
  - slideshow
  - terminal
media: https://raw.githubusercontent.com/jaspervdj/patat/main/extra/demo.gif
logo: https://fav.farm/%F0%9F%A5%94
updated: '2026-12-27'
repo_stars: 2753
repo_stars_recent: 1
repo_updated: "2026-06-25"
repo_created: "2016-09-23"
repo_release: "v0.15.2.0"
repo_release_date: "2025-08-06"
---
