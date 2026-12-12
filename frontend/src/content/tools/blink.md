---
name: blink
category: Development Tools
short_description: tiniest x86-64-linux emulator
description: >-
  blink is a compact virtual machine written in C that runs x86-64 Linux
  binaries across POSIX operating systems (such as Linux, macOS, and BSDs) and
  host CPU architectures.  

  It aims to match qemu-x86_64 workflows in a tiny footprint (~221 KB default,
  ~115 KB stripped/minimal) with optional JIT compilation and fast execution for
  short-lived programs.  

  The repository also includes blinkenlights, a terminal debugger UI that
  visualizes assembly stepping, memory panels, and reverse execution with
  scroll-wheel history rewinding.
repository_url: https://github.com/jart/blink
author: jart
license: ISC
language: C
installation:
  - method: pacman
    command: pacman -S blink-emulator
  - method: brew
    command: brew install blink
  - method: port
    command: sudo port install blink
  - method: nix
    command: nix-env -iA blink
platforms:
  - Linux
  - macOS
tags:
  - emulator
  - virtual-machine
  - debugger
  - reverse-debugging
  - jit
media: https://raw.githubusercontent.com/jart/blink/master/blink/blink-gcc.png
logo: https://avatars.githubusercontent.com/u/49262?v=4
updated: '2026-12-01'
repo_stars: 7626
repo_stars_recent: 11
repo_updated: "2026-12-11"
repo_created: "2022-11-03"
repo_release: "1.1.0"
repo_release_date: "2024-01-21"
---
