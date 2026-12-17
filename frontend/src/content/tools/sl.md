---
name: sl
category: Fun & Eye Candy
short_description: 'SL(1): Cure your bad habit of mistyping'
description: >-
  sl is a terminal-only program that activates when you accidentally type "sl"
  instead of "ls", providing a visual gag to highlight the typo rather than
  performing any file-listing function.


  When executed, the command launches an ASCII steam-locomotive animation that
  traverses the width of the terminal, respects the current window dimensions,
  and terminates automatically after the train disappears.


  The executable is a small, self-contained binary compiled for Unix-like
  operating systems, requiring no external configuration files or runtime
  dependencies beyond the standard C library.
repository_url: https://github.com/mtoyoda/sl
author: mtoyoda
license: Other
language: C
installation:
  - method: apt
    command: apt-get install sl
  - method: pacman
    command: pacman -S sl
  - method: dnf
    command: dnf install sl
  - method: yum
    command: yum install sl
  - method: zypper
    command: zypper install sl
  - method: apk
    command: apk add sl
  - method: brew
    command: brew install sl
  - method: pkgin
    command: pkgin install games/sl
platforms:
  - Linux
  - macOS
tags:
  - ascii-art
  - animation
media: https://raw.githubusercontent.com/mtoyoda/sl/master/demo.gif
logo: https://avatars.githubusercontent.com/u/4341179?v=4
updated: '2026-12-13'
repo_stars: 3376
repo_stars_recent: 6
repo_updated: "2024-06-11"
repo_created: "2013-05-04"
repo_release: "5.02"
repo_release_date: "2014-09-02"
---
