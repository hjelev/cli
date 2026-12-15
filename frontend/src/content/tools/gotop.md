---
name: gotop
category: System Monitoring
short_description: A terminal based graphical activity monitor inspired by gtop and vtop
description: >-
  gotop is a terminal-based graphical activity monitor written in Go that
  visualises system metrics such as CPU, memory, disk, and network usage,
  replacing manual parsing of /proc files.


  The "--nvidia" flag adds GPU temperature and utilization panels, the "remote"
  extension pulls Prometheus metrics from other gotop instances, and the "?" key
  displays an on-screen list of configurable key bindings.


  Configuration files allow custom layouts, color schemes, and device filters,
  while the binary embeds fonts and translations via Go 1.16’s embed feature and
  runs on Linux, macOS, FreeBSD, and limited Windows builds.
repository_url: https://github.com/xxxserxxx/gotop
author: xxxserxxx
license: Other
language: Go
installation:
  - method: apt
    command: apt install gotop
  - method: pacman
    command: pacman -S gotop
  - method: dnf
    command: dnf install gotop
  - method: zypper
    command: zypper in gotop
  - method: apk
    command: apk add gotop
  - method: brew
    command: brew install gotop
  - method: pkg
    command: pkg install gotop
  - method: choco
    command: choco install gotop
  - method: scoop
    command: scoop install gotop
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - top
media: >-
  https://raw.githubusercontent.com/xxxserxxx/gotop/master/assets/screenshots/demo.gif
logo: https://cli.masoko.net/uploads/gotop/logo.png
updated: '2026-12-14'
repo_stars: 3103
repo_stars_recent: 1
repo_updated: "2026-05-07"
repo_created: "2020-02-12"
repo_release: "v4.2.0"
repo_release_date: "2022-09-29"
---
