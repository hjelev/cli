---
name: dysk
category: System Monitoring
short_description: A linux utility to get information on filesystems, like df but better
description: >-
  dysk is a cross-platform command-line utility that reports mounted filesystem
  statistics on Linux, macOS, and Windows, offering a more flexible alternative
  to the traditional df command.


  Custom choice of column lets users select which metrics appear, JSON output
  provides machine-readable data, and filters enable narrowing results by
  filesystem type or mount point.


  The library component supplies its data via the lfs-core crate, allowing
  developers to embed dysk’s reporting functionality directly into Rust
  applications.
repository_url: https://github.com/canop/dysk
website: https://dystroy.org/dysk
author: Canop
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install --locked dysk
  - method: conda
    command: conda install --channel conda-forge dysk
  - method: pacman
    command: pacman -S dysk
  - method: zypper
    command: zypper install dysk
  - method: apk
    command: apk add dysk
  - method: nix
    command: nix-env -iA dysk
  - method: brew
    command: brew install dysk
  - method: eget
    command: eget Canop/dysk
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - filesystem
  - hacktoberfest
  - linux
  - rust
media: https://cli.masoko.net/uploads/dysk/media.png
logo: https://cli.masoko.net/uploads/dysk/logo.svg
updated: '2026-12-24'
repo_stars: 2917
repo_stars_recent: 3
repo_updated: "2026-12-26"
repo_created: "2020-10-09"
repo_release: "v3.8.2"
repo_release_date: "2026-11-02"
---
