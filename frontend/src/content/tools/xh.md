---
name: xh
category: HTTP & API Clients
short_description: Friendly and fast tool for sending HTTP requests
description: >-
  xh is a fast Rust-based command-line HTTP client that reimplements HTTPie's
  ergonomic request syntax and formatted terminal output with fast startup and
  minimal runtime overhead.It supports JSON and form payloads, query parameters,
  custom headers, multipart uploads, sessions, authentication, redirects,
  streaming, and --curl command translation.  

  Built as a single binary for API testing and scripting, it also includes
  shorthand URLs (such as :8080/path), xhs HTTPS-by-default aliases, and HTTPie
  compatibility mode.
repository_url: https://github.com/ducaale/xh
author: ducaale
license: MIT
language: Rust
installation:
  - method: apt
    command: sudo apt install xh
  - method: pacman
    command: pacman -S xh
  - method: apk
    command: apk add xh
  - method: nix
    command: nix-env -iA xh
  - method: yum
    command: yum install xh
  - method: emerge
    command: emerge net-misc/xh
  - method: zypper
    command: zypper install xh
  - method: brew
    command: brew install xh
  - method: port
    command: sudo port install xh
  - method: pkg
    command: pkg install xh
  - method: scoop
    command: scoop install xh
  - method: choco
    command: choco install xh
  - method: winget
    command: winget add ducaale.xh
  - method: cargo
    command: cargo install xh
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - api-testing
  - cli
  - developer-tools
  - http-client
  - rust
  - terminal
media: https://raw.githubusercontent.com/ducaale/xh/master/assets/xh-demo.gif
logo: https://avatars.githubusercontent.com/u/16341131?v=4
updated: '2026-11-28'
repo_stars: 8367
repo_stars_recent: 108
repo_updated: "2026-12-06"
repo_created: "2020-09-10"
repo_release: "v0.26.3"
repo_release_date: "2026-10-21"
---
