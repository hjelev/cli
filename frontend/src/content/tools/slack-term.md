---
name: slack-term
category: Utilities & Other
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
  - golang
  - slack
  - terminal
  - tui
media: >-
  https://raw.githubusercontent.com/jpbruinsslot/slack-term/master/screenshot.png
logo: https://avatars.githubusercontent.com/u/1571710?v=4
updated: '2026-12-08'
---
