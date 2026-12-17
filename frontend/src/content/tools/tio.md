---
name: tio
category: Utilities & Other
short_description: A serial device I/O tool
description: >-
  tio is a command-line utility for connecting to serial TTY devices, offering
  automatic detection and reconnection to simplify basic I/O for embedded
  developers and hackers.


  The tool lists available ports with topology IDs, supports X-modem/Y-modem
  file transfers, and provides Lua scripting for expect-like automation while
  allowing input/output mode switching between normal, hex and line.


  Its configuration system enables profile inclusion, Bash completion, and
  socket redirection, and it runs on Linux and macOS with support for RS-485,
  custom baud rates, and line-pulse control.
repository_url: https://github.com/tio/tio
website: https://tio.github.io
author: tio
license: Other
language: C
installation:
  - method: apk
    command: apk add tio
  - method: pacman
    command: pacman -S tio
  - method: yum
    command: yum install tio
  - method: dnf
    command: dnf install tio
  - method: zypper
    command: zypper install tio
  - method: snap
    command: snap install tio --classic
  - method: apt
    command: apt-get install tio
  - method: pkg
    command: pkg add comms/tio
  - method: brew
    command: brew install tio
  - method: port
    command: port install tio
platforms:
  - Linux
  - macOS
tags:
  - automation
  - cli
  - command-line
  - developers
  - embedded
  - hackers
  - linux
  - lua
  - macos
  - open-source
  - rs-232
  - rs-485
  - script
  - serial
  - serial-port
  - terminal
  - tty
  - uart
  - xmodem
  - ymodem
media: https://raw.githubusercontent.com/tio/tio/master/images/tio-demo.gif
logo: https://raw.githubusercontent.com/tio/tio/master/images/tio-icon.png
updated: '2026-12-14'
repo_stars: 3265
repo_stars_recent: 15
repo_updated: "2026-01-22"
repo_created: "2014-09-27"
repo_release: "v3.9"
repo_release_date: "2025-04-13"
---
