---
name: dry
category: DevOps & Cloud
short_description: dry - A Docker manager for the terminal @
description: >-
  dry is a terminal application for Docker and Docker Compose that lets you
  browse and manage containers, images, networks, volumes, and compose projects
  without leaving the console.


  The global keybindings let you filter lists with %, sort with F1, and refresh
  with F5, while the container view provides an Attach command (Enter), log
  streaming (l), and exec shell (x) directly from the UI.


  The workspace mode (--workspace) adds a three-pane layout with a persistent
  navigator, context pane, and activity pane, and the binary runs on Linux,
  macOS, Windows, and FreeBSD without external dependencies.
repository_url: https://github.com/moncho/dry
website: http://moncho.github.io/dry/
author: moncho
license: MIT
language: Go
installation:
  - method: other
    command: yaourt -S dry-bin
  - method: brew
    command: brew install moncho/dry/dry
  - method: eget
    command: eget moncho/dry
platforms:
  - Linux
  - macOS
tags:
  - docker
  - docker-cli
  - docker-engine
  - docker-swarm
  - golang
media: https://moncho.github.io/dry/dry-mon.gif
logo: https://avatars.githubusercontent.com/u/50428?v=4
updated: '2026-12-13'
repo_stars: 3281
repo_stars_recent: 1
repo_updated: "2026-09-04"
repo_created: "2015-11-10"
repo_release: "v0.13.0"
repo_release_date: "2026-03-29"
---
