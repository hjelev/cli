---
name: eget
category: Utilities & Other
short_description: Easily install prebuilt binaries from GitHub.
description: >-
  eget is a command-line installer that fetches pre-built binaries from GitHub
  releases or direct URLs, extracting a single executable into the current
  directory to simplify manual binary deployment.


  The tool supports asset filtering with the --asset flag, automatic SHA-256
  verification of downloaded files, and the --to option to move the extracted
  binary to a user-specified location.


  Configuration is handled via a TOML file (defaulting to ~/.eget.toml) allowing
  global or per-repository defaults such as target directories, system
  selection, and GitHub token authentication.
repository_url: https://github.com/zyedidia/eget
author: zyedidia
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/zyedidia/eget@latest
  - method: script
    command: curl https://zyedidia.github.io/eget.sh | sh
  - method: pacman
    command: pacman -S eget-bin
  - method: nix
    command: nix-shell -p eget
  - method: brew
    command: brew install eget
  - method: scoop
    command: scoop install eget
  - method: choco
    command: choco install eget
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - command-line-tool
  - go
  - golang
  - installer
  - prebuilt-binaries
media: https://raw.githubusercontent.com/zyedidia/blobs/master/eget-demo.gif
logo: https://avatars.githubusercontent.com/u/5513065?v=4
updated: '2026-12-13'
repo_stars: 2116
repo_stars_recent: 0
repo_updated: "2024-07-09"
repo_created: "2021-08-17"
repo_release: "v1.3.4"
repo_release_date: "2024-06-07"
---
