---
name: pastel
category: Utilities & Other
short_description: A command-line tool to generate, analyze, convert and manipulate colors
description: >-
  Rust CLI tool to generate, analyze, convert, and manipulate colors across
  formats and color spaces such as sRGB, HSL, Lab, and LCH.  

  Supports terminal color swatches, contrast and luminance checks, color mixing,
  gradients, and pipe-friendly subcommands for shell scripts.  

  Distributes as a single binary via Cargo, Homebrew, and system package
  managers across Linux, macOS, and Windows.
repository_url: https://github.com/sharkdp/pastel
author: sharkdp
license: Apache-2.0
language: Rust
installation:
  - method: cargo
    command: cargo install pastel
  - method: pacman
    command: pacman -S pastel
  - method: zypper
    command: zypper install pastel
  - method: apk
    command: apk add pastel
  - method: nix
    command: nix-env --install pastel
  - method: snap
    command: snap install pastel
  - method: brew
    command: brew install pastel
  - method: port
    command: sudo port install pastel
  - method: pkg
    command: pkg install pastel
  - method: scoop
    command: scoop install pastel
  - method: winget
    command: winget install sharkdp.pastel
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - color-converter
  - color-space
  - colors
  - command-line
  - rust
  - terminal
  - tool
media: https://raw.githubusercontent.com/sharkdp/pastel/master/doc/pastel.gif
logo: https://avatars.githubusercontent.com/u/4209276?v=4
updated: '2026-12-08'
---
