---
name: fq
category: Development Tools
short_description: >-
  fq - jq for binary formats. Tool, language and decoders for working with
  binary formats.
description: >-
  fq is a Go-based CLI tool and query language modeled on jq for inspecting,
  decoding, slicing, and transforming binary data and file formats.   

  It supports bit-level and nested format decoding across media containers,
  archives, network/crypto formats, and encodings, complete with a structural
  hex view and an interactive REPL with auto-completion.   

  Designed for terminal workflows, it lets you query structured binary fields
  using jq-style expressions and extract or manipulate byte and bit ranges.
repository_url: https://github.com/wader/fq
website: https://wader.github.io/fq/
author: wader
license: Other
language: Go
installation:
  - method: apt
    command: apt-get install fq
  - method: pacman
    command: pacman -S fq
  - method: zypper
    command: zypper install fq
  - method: apk
    command: apk add fq
  - method: go
    command: go install github.com/wader/fq@latest
  - method: brew
    command: brew install wader/tap/fq
  - method: port
    command: sudo port install fq
  - method: scoop
    command: scoop install fq
  - method: pkg
    command: pkg install misc/fq
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - binary
  - cli
  - decode
  - go
  - golang
  - hexdump
  - jq
  - json
  - pcap
  - query
  - repl
  - tls
  - xml
media: https://raw.githubusercontent.com/wader/fq/master/doc/demo.svg
logo: https://avatars.githubusercontent.com/u/185566?v=4
updated: '2026-11-28'
repo_stars: 10657
repo_stars_recent: 15
repo_updated: "2026-12-05"
repo_created: "2021-02-07"
repo_release: "v0.18.0"
repo_release_date: "2026-08-25"
---
