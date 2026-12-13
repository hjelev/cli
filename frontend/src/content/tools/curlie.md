---
name: curlie
category: HTTP & API Clients
short_description: The power of curl, the ease of use of httpie.
description: >-
  curlie is a command-line HTTP client that wraps curl, offering an httpie-style
  syntax while preserving curl’s full option set, simplifying API testing and
  web requests.


  The tool formats JSON responses with pretty-printing, writes request headers
  to stderr, and provides a --curl flag that outputs the exact curl command
  executed.


  Its build process uses goreleaser to produce cross-platform binaries, and the
  source is distributed under the MIT License, allowing straightforward
  compilation on Linux, macOS, and Windows.
repository_url: https://github.com/rs/curlie
website: https://rs.github.io/curlie
author: rs
license: MIT
language: Go
installation:
  - method: pacman
    command: pacman -S curlie
  - method: zypper
    command: zypper install curlie
  - method: apk
    command: apk add curlie
  - method: nix
    command: nix-shell -p curlie
  - method: brew
    command: brew install curlie
  - method: port
    command: sudo port install curlie
  - method: brew
    command: brew install curlie
  - method: scoop
    command: scoop install curlie
  - method: script
    command: curl -sS https://webinstall.dev/curlie | bash
  - method: script
    command: curl.exe -A "MS" https://webinstall.dev/curlie | powershell
  - method: pkg
    command: pkg install curlie
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - api-client
  - cli
  - curl
  - developer-tools
  - go
  - http-client
  - httpie
  - terminal
  - webdevelopment
media: https://raw.githubusercontent.com/rs/curlie/master/doc/put.png
logo: https://avatars.githubusercontent.com/u/68232?v=4
updated: '2026-12-12'
repo_stars: 3738
repo_stars_recent: 0
repo_updated: "2025-12-07"
repo_created: "2018-05-26"
repo_release: "v1.8.2"
repo_release_date: "2025-03-07"
---
