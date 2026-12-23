---
name: yq
category: Data Processing
short_description: >-
  Command-line YAML, XML, TOML processor - jq wrapper for YAML/XML/TOML
  documents
description: >-
  yq is a command-line processor that accepts YAML, XML, or TOML files, converts
  them to JSON, and pipes the data to jq, enabling complex queries without
  manual format conversion.


  The tool offers the –y/–Y options to output YAML or preserve tags and styles,
  the –i flag for in-place editing, and the –F switch to handle YAML
  front-matter while forwarding all other jq arguments.


  Its architecture relies on Python wrappers that invoke jq, uses xmltodict for
  XML transcoding, tomlkit for TOML handling, and supports streaming large XML
  documents via the –-xml-item-depth parameter.
repository_url: https://github.com/kislyuk/yq
website: https://kislyuk.github.io/yq/
author: kislyuk
license: Apache-2.0
language: Python
installation:
  - method: go
    command: go install github.com/mikefarah/yq/v4@latest
  - method: port
    command: sudo port install yq
  - method: port
    command: sudo port install yq
  - method: apt
    command: sudo apt install yq
  - method: snap
    command: snap install yq
  - method: pacman
    command: pacman -S go-yq
  - method: apk
    command: apk add yq-go
  - method: choco
    command: choco install yq
  - method: scoop
    command: scoop install main/yq
  - method: winget
    command: winget install --id MikeFarah.yq
  - method: eget
    command: eget mikefarah/yq
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - command-line
  - jq
  - json
  - xml
  - yaml
  - yml
media: >-
  https://www.avonture.be/assets/images/linux-yq-64f26ff3921b8bf27462fb7971eb0cd5.webp
logo: https://avatars.githubusercontent.com/u/862013?v=4
updated: '2026-12-16'
repo_stars: 3010
repo_stars_recent: 1
repo_updated: "2026-12-19"
repo_created: "2017-01-13"
repo_release: "v4.4.5"
repo_release_date: "2026-10-11"
---
