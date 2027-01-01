---
name: jqp
category: Data Processing
short_description: A TUI playground to experiment with jq
description: >-
  jqp is a terminal user interface that lets you run jq queries interactively
  against JSON or NDJSON supplied via files or standard input, turning ad-hoc
  command-line filtering into a visual workflow.


  The interface offers a live input panel that streams NDJSON lines, a query box
  with run-on-type execution toggled by ctrl-g, and an output panel where ctrl-s
  saves results or copies them to the clipboard.


  Configuration is driven by a YAML file (default ~/.jqp.yaml) supporting
  themes, line-wrap, mouse handling, max-lines limits and custom keybindings,
  and the tool is built on the gojq library for Go-based jq execution.
repository_url: https://github.com/noahgorstein/jqp
author: noahgorstein
license: MIT
language: Go
installation:
  - method: brew
    command: brew install jqp
  - method: port
    command: sudo port install jqp
  - method: aur
    command: yay -S jqp-bin
  - method: snap
    command: sudo snap install jqp
platforms:
  - Linux
  - macOS
tags:
  - go
  - jq
  - tui
media: https://cli.masoko.net/uploads/jqp/media.png
logo: https://avatars.githubusercontent.com/u/23270779?v=4
updated: '2026-12-27'
repo_stars: 2855
repo_stars_recent: 1
repo_updated: "2026-12-31"
repo_created: "2022-08-28"
repo_release: "v0.9.0"
repo_release_date: "2026-12-12"
---
