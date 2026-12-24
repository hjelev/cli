---
name: hstr
category: Shell & Terminal
short_description: >-
  Bash and Zsh shell history TUI suggest box - easily view, navigate, search and
  manage your command history.
description: >-
  hstr is a terminal utility for Bash and Zsh that presents a TUI suggest box,
  allowing users to view, navigate, search and manage their command history
  without typing long queries.


  The tool provides an interactive history view with fuzzy search, a bookmark
  command to flag favorite entries, and a delete operation to purge obsolete or
  sensitive commands directly from the list.


  Configuration is performed by appending the output of hstr
  --show-bash-configuration or hstr --show-zsh-configuration to the respective
  shell rc files, and the program runs on Linux, macOS, BSD and WSL
  environments.
repository_url: https://github.com/dvorka/hstr
website: https://projects.mindforger.com/
author: dvorka
license: Apache-2.0
language: C
installation:
  - method: apt
    command: apt-get install hstr
  - method: pacman
    command: pacman -S hstr-git
  - method: dnf
    command: dnf install hstr
  - method: apk
    command: apk add hstr
  - method: emerge
    command: emerge app-shells/hstr
  - method: brew
    command: brew install hstr
  - method: port
    command: sudo port install hstr
  - method: pkg
    command: pkg install hstr
platforms:
  - Linux
  - macOS
tags:
  - bash
  - c
  - cli
  - command-history
  - history
  - linux
  - ubuntu
  - zsh
media: https://raw.githubusercontent.com/dvorka/hstr/master/doc/hstr-v2.gif
logo: https://projects.mindforger.com/hstr-icon.svg
updated: '2026-12-11'
repo_stars: 4474
repo_stars_recent: 0
repo_updated: "2026-11-26"
repo_created: "2013-12-02"
repo_release: "v3.3"
repo_release_date: "2026-11-04"
---
