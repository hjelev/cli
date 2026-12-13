---
name: ddgr
category: Search
short_description: 🦆 DuckDuckGo from the terminal
description: >-
  ddgr is a command-line utility that queries DuckDuckGo’s HTML search engine
  from the terminal, letting users retrieve web results without leaving the
  console.


  The tool supports custom result pagination with –n, instant answers via –i,
  and direct opening of the top result using –j, while also providing Bash,
  Fish, and Zsh completion scripts and DuckDuckGo Bang shortcuts.


  Its configuration relies on environment variables such as BROWSER and
  DDGR_COLORS, and it can tunnel traffic through an HTTPS proxy via –p,
  operating on any platform that runs Python 3.11+.
repository_url: https://github.com/jarun/ddgr
author: jarun
license: GPL-3.0
language: Python
installation:
  - method: pip
    command: pip install ddgr
  - method: apt
    command: apt-get install ddgr
  - method: pacman
    command: pacman -S ddgr
  - method: dnf
    command: dnf install ddgr
  - method: yum
    command: yum install ddgr
  - method: zypper
    command: zypper install ddgr
  - method: apk
    command: apk add ddgr
  - method: emerge
    command: emerge --ask net-misc/ddgr
  - method: brew
    command: brew install ddgr
  - method: pkg
    command: pkg install www/ddgr
platforms:
  - Linux
  - macOS
tags:
  - cli
  - command-line
  - console
  - duckduckgo
  - duckduckgo-bang
  - privacy-aware
  - standalone
  - terminal
  - web-search
media: https://asciinema.org/a/212198
logo: https://fav.farm/%F0%9F%A6%86
updated: '2026-12-13'
repo_stars: 3587
repo_stars_recent: 0
repo_updated: "2026-12-08"
repo_created: "2016-07-06"
repo_release: "v2.2"
repo_release_date: "2023-12-29"
---
