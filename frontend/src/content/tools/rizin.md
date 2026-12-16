---
name: rizin
category: Security
short_description: UNIX-like reverse engineering framework and command-line toolset.
description: >-
  rizin is a UNIX-like reverse-engineering framework and command-line toolset
  that works with binaries, disk images and live processes, replacing ad-hoc
  disassembly scripts with an integrated analysis environment.


  The rizin core provides interactive disassembly, a built-in debugger, and a
  hex editor, while auxiliary tools such as rz-bin, rz-diff and rz-find expose
  binary format details, binary comparison and pattern searching directly from
  the shell.


  The rzpipe library enables scripting of rizin from Python, Haskell, OCaml,
  Ruby, Rust and Go, allowing automated analysis pipelines to be built on top of
  its meson-compiled, cross-platform engine.
repository_url: https://github.com/rizinorg/rizin
website: https://rizin.re
author: rizinorg
license: LGPL-3.0
language: C
installation:
  - method: pacman
    command: pacman -S rizin
  - method: dnf
    command: dnf install rizin
  - method: yum
    command: yum install rizin
  - method: zypper
    command: zypper install rizin
  - method: apk
    command: apk add rizin
  - method: nix
    command: nix-env -iA rizin
  - method: emerge
    command: emerge dev-util/rizin
  - method: brew
    command: brew install rizin
  - method: port
    command: sudo port install rizin
  - method: pkg
    command: pkg install rizin
  - method: scoop
    command: scoop install rizin
  - method: choco
    command: choco install rizin
  - method: winget
    command: winget install --id=Rizin.Rizin -e
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - debugging
  - exploitation
  - program-analysis
  - reverse-engineering
  - security
media: https://rizin.re/images/rizin-demo.gif
logo: https://raw.githubusercontent.com/rizinorg/rizin/dev/doc/img/rizin.svg
updated: '2026-12-11'
repo_stars: 4324
repo_stars_recent: 26
repo_updated: "2026-12-16"
repo_created: "2020-09-30"
repo_release: "v0.9.1"
repo_release_date: "2026-06-29"
---
