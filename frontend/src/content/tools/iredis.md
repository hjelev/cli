---
name: iredis
category: Databases & SQL
short_description: >-
  Interactive Redis: A Terminal Client for Redis with AutoCompletion and Syntax
  Highlighting.
description: >-
  iredis is an interactive terminal client for Redis that adds auto-completion,
  syntax highlighting, and safety checks to the standard redis-cli workflow,
  helping operators avoid costly accidental commands.


  Advanced code completion suggests keys from prior KEYS results, command
  validation highlights syntax errors such as malformed CLUSTER MEET arguments,
  and the peek command automatically determines a key’s type to run the
  appropriate GET/LRANGE/SSCAN retrieval.


  Configuration is driven by a layered .iredisrc system supporting URL, DSN, and
  NAT-map options, while the Python-based binary can run on any platform without
  a Python interpreter and integrates a pager for long outputs.
repository_url: https://github.com/laixintao/iredis
website: https://iredis.xbin.io
author: laixintao
license: BSD-3-Clause
language: Python
installation:
  - method: pip
    command: pip install iredis
  - method: pipx
    command: pipx install iredis
  - method: brew
    command: brew install iredis
  - method: apt
    command: apt install iredis
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - command-line-tool
  - redis
  - redis-cli
  - redis-client
media: https://raw.githubusercontent.com/laixintao/iredis/master/docs/assets/demo.svg
logo: https://cli.masoko.net/uploads/iredis/logo.png
updated: '2026-12-27'
repo_stars: 2764
repo_stars_recent: 0
repo_updated: "2026-11-02"
repo_created: "2019-01-18"
repo_release: "v1.16.0"
repo_release_date: "2026-02-20"
---
