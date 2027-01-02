---
name: NBping
category: Networking
short_description: >-
  🏎  Nping mean NB Ping, A Ping Tool in Rust with Real-Time Data and
  Visualizations
description: >-
  NBping is a Rust-based ping utility that targets individual hosts or IP
  ranges, providing concurrent reachability checks and real-time visual feedback
  to replace manual ping loops.


  The view-type option switches among graph, table, point, and sparkline
  displays, the exporter subcommand outputs Prometheus-compatible metrics on a
  configurable port, and the multiple flag limits concurrent targets per run.


  Configuration can be supplied via a YAML file whose fields mirror command-line
  flags, with precedence rules that let CLI arguments override file settings,
  and the tool runs on macOS and other platforms supporting Rust binaries.
repository_url: https://github.com/hanshuaikang/NBping
author: hanshuaikang
license: MIT
language: Rust
installation:
  - method: aur
    command: yay -S nping
  - method: brew
    command: brew install nbping
  - method: eget
    command: eget hanshuaikang/nping
  - method: binary
    command: https://github.com/hanshuaikang/NBping/releases
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - ping
media: https://raw.githubusercontent.com/hanshuaikang/NBping/main/docs/imgs/views.gif
logo: https://fav.farm/%F0%9F%8F%8E
updated: '2026-12-29'
repo_stars: 2266
repo_stars_recent: 4
repo_updated: "2026-08-31"
repo_created: "2024-12-21"
repo_release: "v0.7.1"
repo_release_date: "2026-06-28"
---
