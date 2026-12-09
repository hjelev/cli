---
name: presenterm
category: Notes & Documents
short_description: A markdown terminal slideshow tool
description: >-
  presenterm is a Rust-based terminal slideshow tool that turns plain Markdown
  files into interactive presentations complete with custom themes, syntax
  highlighting, column layouts, slide pauses, transitions, and speaker notes.  

  It supports inline images and animated GIFs on capable terminals (such as
  Kitty, iTerm2, WezTerm, Ghostty, and Foot), LaTeX/Typst formulas, Mermaid and
  D2 diagrams, selective code highlighting, live code execution, and PDF or HTML
  export.  

  Built for terminal-native talks and fast editing loops, it auto-reloads slides
  on file changes, offers a slide index modal, and lets you customize key
  bindings and themes.
repository_url: https://github.com/mfontanini/presenterm
website: https://mfontanini.github.io/presenterm/
author: mfontanini
license: BSD-2-Clause
language: Rust
installation:
  - method: pacman
    command: pacman -S presenterm-bin
  - method: yum
    command: yum install presenterm
  - method: zypper
    command: zypper install presenterm
  - method: nix
    command: nix-env -iA presenterm
  - method: brew
    command: brew install presenterm
  - method: port
    command: sudo port install presenterm
  - method: scoop
    command: scoop install presenterm
  - method: cargo
    command: cargo install presenterm
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - markdown
  - markdown-slides
  - presentation
  - rust
  - slides
  - slideshow
  - terminal
media: >-
  https://raw.githubusercontent.com/mfontanini/presenterm/master/docs/src/assets/demo.gif
logo: https://avatars.githubusercontent.com/u/969090?v=4
updated: '2026-11-28'
repo_stars: 9025
repo_stars_recent: 18
repo_updated: "2026-11-24"
repo_created: "2023-08-27"
repo_release: "v0.16.1"
repo_release_date: "2026-02-20"
---
