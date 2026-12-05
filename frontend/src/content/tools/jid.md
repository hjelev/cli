---
name: jid
category: Development Tools
short_description: json incremental digger
description: >-
  jid (JSON Incremental Digger) is an interactive terminal JSON explorer written
  in Go that lets you drill down into JSON data incrementally using jq-style dot
  paths and JMESPath expressions.  

  It provides tab auto-completion for keys, array indices, and type-filtered
  JMESPath functions with argument templates, while highlighting matching keys
  and scrolling the JSON view in real time.  

  You can pipe JSON from commands or files, inspect results interactively, and
  output either the extracted JSON or the constructed query (-q) on exit.
repository_url: https://github.com/simeji/jid
author: simeji
license: MIT
language: Go
installation:
  - method: brew
    command: brew install jid
  - method: port
    command: sudo port install jid
  - method: apt
    command: apt install jid
  - method: aur
    command: yay -S jid
  - method: dnf
    command: dnf install jid
  - method: pkg
    command: pkg install jid
  - method: scoop
    command: scoop install jid
  - method: go
    command: go install github.com/simeji/jid/cmd/jid@latest
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - go
  - golang
  - jid
  - json
  - tool
media: https://cli.masoko.net/uploads/jid/media.gif
logo: https://cli.masoko.net/uploads/jid/logo.png
updated: '2026-12-01'
repo_stars: 7211
repo_stars_recent: 0
repo_updated: "2026-08-02"
repo_created: "2016-06-06"
repo_release: "v1.1.3"
repo_release_date: "2026-08-02"
---
