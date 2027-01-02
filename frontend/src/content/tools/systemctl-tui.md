---
name: systemctl-tui
category: DevOps & Cloud
short_description: A fast, simple TUI for interacting with systemd services and their logs
description: >-
  systemctl-tui is a terminal user interface for systemd that runs on Linux,
  allowing users to browse, control, and edit services, timers, and their
  journal logs without leaving the console.


  The unit list can be filtered by status with the f key, remote hosts are
  managed via SSH using the --host or --remote flags, and shell completions are
  generated for bash, zsh, fish, nushell, elvish, and PowerShell.


  Configuration is handled through command-line options such as --filter and
  --host, the binary is distributed for x64 and ARM64 Linux, and the tool relies
  on the systemd-stdio-bridge and journalctl utilities on both local and remote
  machines.
repository_url: https://github.com/rgwood/systemctl-tui
author: rgwood
license: MIT
language: Rust
installation:
  - method: script
    command: >-
      curl
      https://raw.githubusercontent.com/rgwood/systemctl-tui/master/install.sh |
      bash
  - method: pacman
    command: pacman -S systemctl-tui
  - method: emerge
    command: emerge sys-apps/systemctl-tui
  - method: cargo
    command: cargo install systemctl-tui --locked
  - method: eget
    command: eget rgwood/systemctl-tui
platforms:
  - Linux
tags:
  - systemctl
media: https://cli.masoko.net/uploads/systemctl-tui/media.png
logo: https://avatars.githubusercontent.com/u/26268125?v=4
updated: '2027-01-01'
repo_stars: 2148
repo_stars_recent: 1
repo_updated: "2026-12-16"
repo_created: "2023-08-16"
repo_release: "v0.9.2"
repo_release_date: "2026-12-16"
---
