---
name: slack-term
category: Email, Chat & Feeds
short_description: Slack client for your terminal
description: >-
  Terminal Slack client written in Go offering Vim-style keybindings, channel
  navigation, message search, and thread replies.  

  Supports customizable themes, notifications, and configuration via a local
  config file or CLI token flag.Distributes via prebuilt binaries, Go (go
  install), Docker, and community packages.
repository_url: https://github.com/jpbruinsslot/slack-term
author: jpbruinsslot
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/erroneousboat/slack-term
  - method: docker
    command: docker run -it -v [config-file]:/config erroneousboat/slack-term
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - go
  - slack
  - terminal
  - tui
media: >-
  https://raw.githubusercontent.com/jpbruinsslot/slack-term/master/screenshot.png
logo: https://avatars.githubusercontent.com/u/1571710?v=4
updated: '2026-12-08'
repo_stars: 6612
repo_stars_recent: 0
repo_updated: "2024-04-23"
repo_created: "2016-09-11"
repo_release: "v0.5.0"
repo_release_date: "2020-03-14"
---
