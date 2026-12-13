---
name: mtr
category: Networking
short_description: Official repository for mtr, a network diagnostic tool
description: >-
  mtr is a network diagnostic utility that merges traceroute and ping
  capabilities to map and measure the path between the host it runs on and a
  specified destination.


  The tool continuously sends probes with increasing TTL values, displays
  per-hop statistics such as loss percentage and average latency, and allows
  interactive mode toggling between report and real-time views.


  Its configuration supports optional GTK or ncurses interfaces, requires
  setuid-root for raw socket access, and can be built on Unix, macOS, Solaris,
  and Windows via WSL or Cygwin.
repository_url: https://github.com/traviscross/mtr
website: http://www.bitwizard.nl/mtr/
author: traviscross
license: GPL-2.0
language: C
installation:
  - method: apt
    command: apt install mtr
  - method: pacman
    command: pacman -S mtr
  - method: dnf
    command: dnf install mtr
  - method: zypper
    command: zypper in mtr
  - method: apk
    command: apk add mtr
  - method: brew
    command: brew install mtr
  - method: pkg
    command: pkg install mtr
platforms:
  - Linux
  - macOS
tags:
  - traceroute
  - diagnostics
media: https://cli.masoko.net/uploads/mtr/media.png
logo: https://cli.masoko.net/uploads/mtr/logo.png
updated: '2026-12-13'
repo_stars: 3407
repo_stars_recent: 0
repo_updated: "2026-12-08"
repo_created: "2013-02-02"
repo_release: "v0.96"
repo_release_date: "2025-07-06"
---
