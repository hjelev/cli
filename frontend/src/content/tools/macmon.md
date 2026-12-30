---
name: macmon
category: System Monitoring
short_description: >-
  🦀🌡️ Real-time system monitor for Apple Silicon Macs. No sudo. TUI,
  JSON/Prometheus metrics server, and Rust library.
description: >-
  macmon is a terminal-based system monitor for Apple Silicon Macs that reads
  real-time CPU, GPU, ANE power usage, temperatures and memory statistics via a
  private macOS API without requiring sudo.


  The serve subcommand exposes metrics over HTTP in Prometheus format, the pipe
  subcommand streams JSON snapshots for scripting, and the interactive TUI
  displays per-process power, disk and network rates with filterable columns.


  The Rust library provides a Sampler struct that abstracts the private CLPC
  counters, allowing custom integrations while the launchd service can install a
  LaunchDaemon or LaunchAgent for background metric collection.
repository_url: https://github.com/vladkens/macmon
website: https://docs.rs/macmon
author: vladkens
license: MIT
language: Rust
installation:
  - method: brew
    command: brew install vladkens/tap/macmon
  - method: eget
    command: eget vladkens/macmon
platforms:
  - MacOS
tags:
  - apple-silicon
  - cli
  - cpu
  - cpu-monitoring
  - gpu
  - gpu-monitoring
  - grafana
  - m1
  - m2
  - m3
  - m4
  - m5
  - macos
  - monitoring
  - prometheus
  - ratatui
  - rust
  - rust-library
  - system-monitor
  - tui
media: https://raw.githubusercontent.com/vladkens/macmon/assets/macmon-v0.9.png
logo: https://fav.farm/%F0%9F%8C%A1%EF%B8%8F
updated: '2026-12-29'
repo_stars: 2302
repo_stars_recent: 2
repo_updated: "2026-12-25"
repo_created: "2024-06-16"
repo_release: "v0.13.0"
repo_release_date: "2026-12-25"
---
