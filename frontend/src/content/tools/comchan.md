---
name: ComChan
category: Development Tools
short_description: A Blazingly Fast Minimal Serial Monitor with serial plottter TUI and more
description: |-
  ComChan is a terminal-based serial monitor with the following features:
  1. Serial Plotter TUI
  2. 3D telemetry viewer (Braille wireframe and 3D objects)
  3. BLE logs viewer
  4. Defmt logs viewer
  5. File logging (`.log` and `.csv`)
  6. Export plot to SVG
  7. Rhai Scripting support

  and more....
repository_url: https://github.com/Vaishnav-Sabari-Girish/ComChan
website: https://github.com/Vaishnav-Sabari-Girish/ComChan/wiki
author: Vaishnav-Sabari-Girish
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install comchan --all-features
  - method: cargo
    command: cargo binstall comchan
  - method: aur
    command: paru -S comchan-bin
  - method: aur
    command: yay -S comchan-bin
  - method: brew
    command: >-
      brew tap Vaishnav-Sabari-Girish/taps
      https://codeberg.org/Vaishnav-Sabari-Girish/homebrew-taps &&  brew install
      Vaishnav-Sabari-Girish/taps/comchan
  - method: dnf
    command: sudo dnf copr enable vaishnavs/ComChan && sudo dnf install comchan
  - method: zypper
    command: >-
      sudo zypper addrepo
      https://download.opensuse.org/repositories/home:/vaishnavs/openSUSE_Tumbleweed/home:vaishnavs.repo
      && sudo zypper refresh && sudo zypper install comchan
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - 3d
  - cross-platform
  - defmt
  - embedded-systems
  - ratatui
  - rhai
  - ratty
  - rtt
  - rust
  - serial-communication
  - telemetry
  - tui
media: https://github.com/Vaishnav-Sabari-Girish/ComChan/wiki/videos/normal.gif
logo: https://cli.masoko.net/uploads/comchan/logo.png
updated: '2026-12-29'
repo_stars: 182
repo_stars_recent: 2
repo_updated: "2026-12-30"
repo_created: "2025-06-28"
repo_release: "v0.17.0"
repo_release_date: "2026-12-29"
repo_badge: true
comments: []
---
