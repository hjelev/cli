---
name: cpufetch
category: System Monitoring
short_description: Simple yet fancy CPU architecture fetching tool
description: >-
  cpufetch is a command-line utility written in C that queries the host
  processor and prints its architecture, model and micro-architecture in a
  visually appealing format, replacing manual inspection of /proc or systeminfo
  commands.


  The tool supports custom colour schemes via the --color flag, can output logos
  for Intel, AMD, ARM, IBM and other manufacturers, and provides a --debug mode
  that reveals detection details for unsupported CPUs.


  Its implementation relies on standard C libraries and makes direct syscalls on
  Linux, Windows, Android, macOS and FreeBSD, allowing the binary to be built
  with gcc or clang using a simple makefile.
repository_url: https://github.com/Dr-Noob/cpufetch
author: Dr-Noob
license: GPL-2.0
language: C
installation:
  - method: apt
    command: apt-get install cpufetch
  - method: pacman
    command: pacman -S cpufetch
  - method: dnf
    command: dnf install cpufetch
  - method: yum
    command: yum install cpufetch
  - method: zypper
    command: zypper install cpufetch
  - method: snap
    command: sudo snap install cpufetch
  - method: apk
    command: apk add cpufetch
  - method: brew
    command: brew install cpufetch
  - method: port
    command: sudo port install cpufetch
  - method: scoop
    command: scoop install cpufetch
  - method: choco
    command: choco install cpufetch
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - amd
  - android
  - arm
  - cpus
  - intel
  - linux
  - macos
  - microarchitecture
  - windows
media: https://raw.githubusercontent.com/Dr-Noob/cpufetch/master/pictures/examples.gif
logo: https://avatars.githubusercontent.com/u/22979883?v=4
updated: '2026-12-29'
repo_stars: 2173
repo_stars_recent: 0
repo_updated: "2025-11-01"
repo_created: "2018-03-23"
repo_release: "v1.07"
repo_release_date: "2025-11-01"
---
