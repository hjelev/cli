---
name: dog
category: Networking
short_description: A command-line DNS client.
description: >-
  Command-line DNS client written in Rust that serves as a readable, modern
  alternative to dig with colorized terminal output.  

  Supports UDP, TCP, DNS-over-TLS, and DNS-over-HTTPS transports alongside EDNS
  options, custom nameservers, and JSON output for scripting.  

  Distributes via Cargo, Homebrew, Linux package managers, and prebuilt binaries
  for Linux, macOS, and Windows.
repository_url: https://github.com/ogham/dog
website: https://dns.lookup.dog/
author: ogham
license: EUPL-1.2
language: Rust
installation:
  - method: cargo
    command: cargo install dog
  - method: pacman
    command: pacman -S dog
  - method: zypper
    command: zypper install dog
  - method: apk
    command: apk add dog
  - method: snap
    command: snap install dog
  - method: brew
    command: brew install dog
  - method: port
    command: sudo port install dog
  - method: pkg
    command: pkg install dog
  - method: scoop
    command: scoop install dog
  - method: winget
    command: winget install --id=ogham.dog -e
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - client
  - command-line
  - dns
  - rust
media: https://github.com/ogham/dog/raw/master/dog-screenshot.png
logo: https://avatars.githubusercontent.com/u/503760?v=4
updated: '2026-12-08'
repo_stars: 6698
repo_stars_recent: 1
repo_updated: "2024-05-29"
repo_created: "2020-04-25"
repo_release: "v0.1.0"
repo_release_date: "2020-11-07"
---
