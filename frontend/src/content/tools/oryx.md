---
name: oryx
category: Networking
short_description: 🕵️‍♂️ TUI for sniffing network traffic using eBPF on Linux
description: >-
  oryx is a terminal user interface for capturing and inspecting live network
  traffic on Linux systems using eBPF, replacing manual packet-capture commands
  with an interactive view.


  Real-time traffic visualization displays protocol breakdowns, comprehensive
  traffic statistics are shown in a dedicated panel, and a fuzzy search lets
  users filter packets instantly.


  The tool requires Linux kernel 6.10+ and optionally uses nerdfonts for icons,
  while its firewall functionalities integrate directly with eBPF programs for
  on-the-fly filtering.
repository_url: https://github.com/pythops/oryx
author: pythops
license: GPL-3.0
language: Rust
installation:
  - method: pacman
    command: pacman -S oryx
platforms:
  - Linux
tags:
  - bpf
  - ebpf
  - firewall
  - kernel
  - linux
  - network
  - observability
  - ratatui
  - rust
  - security
  - sniffing
  - sysadmin
  - tui
media: https://cli.masoko.net/uploads/oryx/media.png
logo: https://raw.githubusercontent.com/pythops/oryx/main/assets/logo.svg
updated: '2026-12-27'
repo_stars: 2631
repo_stars_recent: 0
repo_updated: "2026-10-18"
repo_created: "2024-09-01"
repo_release: "v0.8.0"
repo_release_date: "2026-02-04"
---
