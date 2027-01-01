---
name: grafatui
category: DevOps & Cloud
short_description: >-
  Explore Prometheus metrics and Grafana dashboards directly from your terminal,
  even over SSH. 🦀 📈
description: >-
  grafatui is a terminal UI that visualises Prometheus metrics and Grafana
  dashboards, letting SREs explore observability data without leaving the
  command line.


  Run PromQL queries for instant or range data, import Grafana JSON dashboards
  with variable overrides, and overlay JSONL event annotations to compare spikes
  across series.


  Configuration is stored in a TOML file, shell completions and a man page
  provide command lookup, and the tool can export SVG/PNG snapshots or record
  frame sequences.
repository_url: https://github.com/fedexist/grafatui
website: https://fedexist.github.io/grafatui/
author: fedexist
license: Apache-2.0
language: Rust
installation:
  - method: brew
    command: brew install fedexist/grafatui/grafatui
  - method: binary
    command: https://github.com/fedexist/grafatui/releases
platforms:
  - Linux
  - macOS
tags:
  - devops
  - grafana
  - monitoring
  - observability
  - prometheus
  - ratatui
  - rust
  - sre
  - tui
media: https://github.com/fedexist/grafatui/raw/main/.github/assets/demo.gif
logo: https://cli.masoko.net/uploads/grafatui/logo.svg
updated: '2026-12-16'
repo_stars: 119
repo_stars_recent: 36
repo_updated: "2026-12-31"
repo_created: "2025-11-22"
repo_release: "v0.1.20"
repo_release_date: "2026-12-16"
repo_badge: true
---
