---
name: Network Doctor
category: Networking
short_description: >-
  Find out why a website won't load or your connection keeps dropping, with
  plain-English checks and next steps.
description: >-
  **Windows:** Download the standalone ZIP for your PC from the [Windows
  guide](https://networkdoctor.dev/docs/installation/#windows). Choose x64
  (`_windows_amd64.zip`) or ARM64 (`_windows_arm64.zip`). Scoop is optional.
  Select **Extract All**, open PowerShell in the extracted folder and run
  `.\netdoc.exe`.


  **macOS and Linux:** Use Homebrew or choose a [standalone download or Linux
  package](https://networkdoctor.dev/docs/installation/). The AUR package is
  community maintained. Building from source requires Go 1.27.4 or newer.


  Run `netdoc` to check your connection or `netdoc example.com` to investigate
  one site. Network Doctor checks your network interface, DNS, TCP, TLS and HTTP
  and suggests what to try next. It can also check proxy connectivity and path
  MTU. Use `netdoc --watch` to record intermittent failures and recoveries, or
  `netdoc --json` for scripts.
repository_url: https://github.com/heymaikol/network-doctor
website: https://networkdoctor.dev/
author: heymaikol
license: Apache-2.0
language: Go
installation:
  - method: brew
    command: brew install network-doctor
  - method: aur
    command: yay -S network-doctor
  - method: scoop
    command: >-
      scoop bucket add heymaikol https://github.com/heymaikol/scoop-bucket;
      scoop install network-doctor
  - method: binary
    command: https://networkdoctor.dev/docs/installation/#windows
  - method: go
    command: go install github.com/heymaikol/network-doctor/v2/cmd/netdoc@latest
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - networking
  - troubleshooting
  - diagnostics
  - dns
  - tcp
  - tls
  - http
  - proxy
  - monitoring
  - tui
  - cli
media: https://networkdoctor.dev/assets/hero.mp4
logo: https://github.com/heymaikol/network-doctor/raw/main/site/assets/network-doctor-logo-128.png
updated: '2027-01-02'
comments: []
repo_stars: 467
repo_stars_recent: 4
repo_updated: '2027-01-01'
repo_created: '2026-06-28'
repo_release: v2.6.1
repo_release_date: '2027-01-01'
---
