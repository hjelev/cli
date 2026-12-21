---
name: httplab
category: HTTP & API Clients
short_description: The interactive web server
description: >-
  HTTPLab is an interactive HTTP server written in Go that captures incoming
  requests and lets developers craft custom responses, simplifying request
  inspection and response prototyping.


  The response builder updates automatically when fields change, supports CORS
  toggling, and allows saving both requests and responses via Ctrl+f and Ctrl+s
  key bindings.


  Configuration is read from a .httplab file in the working directory or $HOME,
  and the tool can be installed as a Go binary, Arch package, or pre-built
  release for multiple architectures.
repository_url: https://github.com/qustavo/httplab
author: qustavo
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/gchaincl/httplab/cmd/httplab@latest
  - method: nix
    command: nix-env -iA httplab
  - method: snap
    command: snap install httplab
  - method: binary
    command: https://github.com/gchaincl/httplab/releases/latest
  - method: other
    command: yaourt httplab
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - developer-tools
  - development
  - golang
  - http
  - httplab
  - inspector
  - testing
  - webserver
media: https://raw.githubusercontent.com/qustavo/httplab/master/images/screencast.gif
logo: >-
  https://raw.githubusercontent.com/qustavo/httplab/master/images/httplab_logo.png
updated: '2026-12-11'
repo_stars: 4138
repo_stars_recent: 0
repo_updated: "2024-02-05"
repo_created: "2017-02-08"
repo_release: "v0.4.0"
repo_release_date: "2017-10-31"
---
