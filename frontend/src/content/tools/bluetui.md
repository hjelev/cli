---
name: bluetui
category: Utilities & Other
short_description: 🛜 TUI for managing bluetooth on Linux
description: >-
  bluetui is a terminal user interface for controlling Bluetooth devices on
  Linux systems that have the BlueZ stack installed, replacing manual
  command-line invocations with an interactive view.


  The device list view shows paired and available devices, the adapter panel
  toggles power, discovery and pairing with single-key shortcuts, and the
  configuration file lets users rebind keys, set layout and enable ASCII mode.


  The configuration system reads a TOML file from the user’s home directory or a
  custom path, and the application is built in Rust using the ratatui library,
  running on any Linux distribution supporting BlueZ.
repository_url: https://github.com/pythops/bluetui
author: pythops
license: GPL-3.0
language: Rust
installation:
  - method: apt
    command: apt-get install
  - method: pacman
    command: pacman -S bluetui
  - method: yum
    command: yum install bluetui
  - method: zypper
    command: zypper install bluetui
  - method: cargo
    command: cargo install bluetui
  - method: eget
    command: eget pythops/bluetui
  - method: emerge
    command: emerge net-wireless/bluetui
  - method: other
    command: x install bluetui
platforms:
  - Linux
tags:
  - bluetooth
  - bluez
  - linux
  - ratatui
  - rust
  - tui
media: https://cli.masoko.net/uploads/bluetui/media.gif
logo: >-
  https://raw.githubusercontent.com/pythops/bluetui/master/assets/bluetui-logo-anim.svg
updated: '2026-12-14'
repo_stars: 3106
repo_stars_recent: 11
repo_updated: "2026-11-23"
repo_created: "2024-02-21"
repo_release: "v0.8.3"
repo_release_date: "2026-11-22"
---
