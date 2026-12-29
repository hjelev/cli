---
name: gonzo
category: Logs
short_description: Gonzo! The Go based TUI log analysis tool
description: >-
  Gonzo is a Go-based terminal UI that consumes log streams from files, stdin,
  Kubernetes pods, or OpenTelemetry endpoints, providing real-time analysis and
  visualisation of log data.


  The dashboard offers live charts of word frequency, severity distribution, and
  time-series graphs, while keyboard shortcuts like d launch an embedded
  Dstl8.Lite web UI and f opens a fullscreen log viewer.


  Configuration is driven by YAML files for custom log formats, supports
  multiple AI providers for pattern detection, and runs on any platform
  supported by the Go binary.
repository_url: https://github.com/control-theory/gonzo
website: https://www.controltheory.com/gonzo/
author: control-theory
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/control-theory/gonzo/cmd/gonzo@latest
  - method: brew
    command: brew install gonzo
  - method: nix
    command: nix run github:control-theory/gonzo
  - method: aur
    command: yay -S gonzo-bin
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - ai
  - golang
  - logs
  - ollama
  - openai
  - opentelemetry
  - otel
  - otlp
  - terminal
  - tui
media: https://www.controltheory.com/wp-content/uploads/2026/02/framecut_gif-1-1.gif
logo: https://cli.masoko.net/uploads/gonzo/logo.png
updated: '2026-12-27'
repo_stars: 2808
repo_stars_recent: 2
repo_updated: "2026-12-28"
repo_created: "2025-08-18"
repo_release: "v0.5.2"
repo_release_date: "2026-12-19"
---
