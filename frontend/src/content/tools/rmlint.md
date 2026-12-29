---
name: rmlint
category: File Management
short_description: Extremely fast tool to remove duplicates and other lint from your filesystem
description: >-
  rmlint is a command-line utility that scans local filesystems for waste such
  as duplicate files, empty directories, and broken symbolic links, helping
  users reclaim storage space.


  Its duplicate-finder can locate both duplicate files and duplicate
  directories, its nonstripped-binary detector flags binaries with debug
  symbols, and its broken-link scanner reports symlinks pointing to missing
  targets.


  Its cross-platform engine compiles on Linux, FreeBSD, macOS, and Solaris,
  includes BTRFS-aware handling, and offers a paranoia mode that verifies hashes
  before any removal.
repository_url: https://github.com/sahib/rmlint
website: http://rmlint.rtfd.org
author: sahib
license: GPL-3.0
language: C
installation:
  - method: apt
    command: sudo apt install rmlint
  - method: dnf
    command: sudo dnf install rmlint
  - method: apk
    command: apk add rmlint
  - method: brew
    command: brew install rmlint
  - method: port
    command: port install rmlint
  - method: pkg
    command: pkg install sysutils/rmlint
platforms:
  - Linux
  - macOS
tags:
  - c
  - deduplication
  - duplicates
  - fdupes
  - filesystem
  - lint
  - python
media: https://asciinema.org/a/8leoh1nqxz7t5o3jkedkh4421
logo: https://rmlint.readthedocs.io/en/master/_static/logo-dark.png
updated: '2026-12-27'
repo_stars: 2507
repo_stars_recent: 1
repo_updated: "2026-11-12"
repo_created: "2010-09-27"
repo_release: "v2.11.0"
repo_release_date: "2026-11-01"
---
