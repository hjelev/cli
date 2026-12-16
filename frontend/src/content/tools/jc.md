---
name: jc
category: Data Processing
short_description: >-
  CLI tool and python library that converts the output of popular command-line
  tools, file-types, and common strings to JSON, YAML, or Dict.
description: >-
  jc is a Python CLI utility and library that converts the text output of common
  command-line tools, file formats, and strings into structured JSON (or YAML
  and Python dictionaries).  

  It supports both piping output (dig example.com | jc --dig) and prefix "magic"
  syntax (jc dig example.com), along with streaming parsers, raw vs typed
  fields, and custom parser plugins.  

  Built to replace brittle awk/sed text scraping in shell scripts and automation
  workflows, it lets you feed CLI output directly into jq, jello, or Python
  code.
repository_url: https://github.com/kellyjonbrazil/jc
author: kellyjonbrazil
license: MIT
language: Python
installation:
  - method: apt
    command: apt-get install jc
  - method: pacman
    command: pacman -S jc
  - method: dnf
    command: dnf install jc
  - method: emerge
    command: emerge dev-python/jc
  - method: zypper
    command: zypper install jc
  - method: brew
    command: brew install jc
  - method: port
    command: sudo port install jc
  - method: scoop
    command: scoop install jc
  - method: pip
    command: pip3 install jc
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - bash
  - bash-scripting
  - cli
  - command-line
  - command-line-interface
  - command-line-tool
  - convert
  - json
  - linux
  - parsers
  - python
  - python-library
  - scripting
  - serialize
  - shell-scripting
  - yaml
media: https://cli.masoko.net/uploads/jc/media.png
logo: https://avatars.githubusercontent.com/u/24423665?v=4
updated: '2026-11-28'
repo_stars: 8722
repo_stars_recent: 11
repo_updated: "2026-12-16"
repo_created: "2019-10-15"
repo_release: "v1.26.3"
repo_release_date: "2026-11-29"
---
