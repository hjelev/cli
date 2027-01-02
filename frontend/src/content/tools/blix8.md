---
name: blix8
category: Fun & Eye Candy
short_description: >-
  A small game console that lives in a Linux terminal. Everything is drawn with
  ▀, ▄ and █.
description: >-
  blix8 is a terminal-based game console that runs on 64-bit Linux (Ubuntu,
  Debian) and WSL, rendering games with block characters to provide a
  lightweight, self-contained gaming environment.


  The shelf view lets users scroll games with arrow keys or the mouse wheel,
  launch a selected title with space, and toggle sound with V, while
  command-line options such as --256 and --mute adjust colour depth and audio
  before execution.


  Configuration files store saves in ~/.local/share/blix8, and the included
  devkit supplies a make-driven workflow, wasi-sdk integration, and commands
  like devkit/blix8-dev new/run/cover/test for creating and testing custom WASM
  games.
repository_url: https://github.com/AngelJumbo/blix8
author: AngelJumbo
license: MIT
language: C
installation:
  - method: script
    command: >-
      curl -fsSL
      https://raw.githubusercontent.com/AngelJumbo/blix8/main/install.sh | sh
platforms:
  - Linux
  - Windows
tags:
  - pixelart
  - game
media: https://raw.githubusercontent.com/AngelJumbo/blix8/main/docs/games.gif
logo: https://avatars.githubusercontent.com/u/31261193?v=4
updated: '2027-01-02'
repo_stars: 3
repo_stars_recent: 3
repo_updated: "2027-01-02"
repo_created: "2027-01-01"
repo_release: "v0.0.3"
repo_release_date: "2027-01-02"
---
