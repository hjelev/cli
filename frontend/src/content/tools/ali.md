---
name: ali
category: HTTP & API Clients
short_description: Generate HTTP load and plot the results in real-time
description: >-
  ali is a terminal-based HTTP load-testing tool that generates requests against
  a target URL and visualises performance metrics in real-time, eliminating the
  need for separate benchmarking and plotting utilities.


  The UI plots latency, percentile and histogram charts while you can switch
  charts with l/h, zoom by dragging the mouse, and export raw results to a
  directory using the --export-to flag.


  The application is built on the termdash and termbox-go libraries, runs on
  Linux, macOS and Windows binaries, and supports configurable rates, durations,
  headers, TLS options and worker pools via command-line flags.
repository_url: https://github.com/nakabonne/ali
author: nakabonne
license: MIT
language: Go
installation:
  - method: pacman
    command: pacman -S ali
  - method: nix
    command: nix-env -iA ali
  - method: go
    command: go install github.com/nakabonne/ali@latest
  - method: brew
    command: brew install nakabonne/ali/ali
  - method: port
    command: sudo port install ali
  - method: pkg
    command: pkg install benchmarks/ali
  - method: apk
    command: apk add ali
  - method: docker
    command: docker run --rm -it nakabonne/ali ali
  - method: rpm
    command: >-
      rpm -ivh
      https://github.com/nakabonne/ali/releases/download/v0.7.3/ali_0.7.3_linux_amd64.rpm
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - benchmarking
  - go
  - load-testing
  - monitoring
  - testing-tools
  - tui
  - visualization
media: https://raw.githubusercontent.com/nakabonne/ali/master/images/demo.gif
logo: https://avatars.githubusercontent.com/u/19730728?v=4
updated: '2026-12-12'
repo_stars: 3938
repo_stars_recent: 0
repo_updated: "2026-01-19"
repo_created: "2020-09-12"
repo_release: "v0.8.0"
repo_release_date: "2026-01-19"
---
