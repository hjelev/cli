---
name: jrnl
category: Notes & Documents
short_description: Collect your thoughts and notes without leaving the command line.
description: >-
  jrnl is a command-line journal and note-taking application written in Python
  for logging, searching, and viewing timestamped entries directly from the
  terminal.  

  It parses natural-language timestamps and splits entries into titles and
  bodies, supporting interactive prompts or external editors.  

  Entries are stored in human-readable plain text and can optionally be
  protected with AES encryption.
repository_url: https://github.com/jrnl-org/jrnl
website: https://jrnl.sh
author: jrnl-org
license: GPL-3.0
language: Python
installation:
  - method: pacman
    command: pacman -S jrnl
  - method: dnf
    command: dnf install jrnl
  - method: zypper
    command: zypper install jrnl
  - method: nix
    command: nix-env -iA jrnl
  - method: emerge
    command: emerge app-text/jrnl
  - method: port
    command: sudo port install jrnl
  - method: pkgin
    command: pkgin install time/py-jrnl
  - method: pip
    command: pip install jrnl
  - method: pipx
    command: pipx install jrnl
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - command-line
  - encrypted
  - journal
  - journal-application
  - jrnl
  - note-taking
  - notes
  - productivity
  - python
  - shell
media: >-
  https://raw.githubusercontent.com/jrnl-org/jrnl/main/docs_theme/assets/readme-header.png
logo: https://jrnl.sh/en/stable/img/jrnl_white.svg
updated: '2026-12-01'
repo_stars: 7382
repo_stars_recent: 15
repo_updated: "2026-12-18"
repo_created: "2012-03-29"
repo_release: "v4.6"
repo_release_date: "2026-08-07"
---
