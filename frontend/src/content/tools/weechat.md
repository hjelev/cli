---
name: weechat
category: Email, Chat & Feeds
short_description: The extensible chat client.
description: >-
  WeeChat is an extensible terminal chat client that runs on Linux, BSD, macOS
  and Windows, providing a unified interface for IRC and other protocols via
  loadable plugins.


  /upgrade reloads the binary without quitting, the relay plugin enables remote
  access through HTTP REST or binary protocols, and scripting support includes
  Python, Perl, Ruby, Lua, Tcl, Scheme, JavaScript and PHP.


  The core is built in C with optional CMake build flags for enabling or
  disabling plugins, and it uses ncurses for the UI while supporting TLS via
  GnuTLS for secure connections.
repository_url: https://github.com/weechat/weechat
website: https://weechat.org
author: weechat
license: GPL-3.0
language: C
installation:
  - method: apt
    command: apt install weechat
  - method: pacman
    command: pacman -S weechat
  - method: dnf
    command: dnf install weechat
  - method: zypper
    command: zypper in weechat
  - method: apk
    command: apk add weechat
  - method: brew
    command: brew install weechat
  - method: pkg
    command: pkg install weechat
platforms:
  - Linux
  - macOS
tags:
  - c
  - chat
  - client
  - extensible
  - irc
  - javascript
  - lua
  - perl
  - php
  - python
  - ruby
  - scheme
  - scripting
  - tcl
media: https://weechat.org/media/images/ft_irc.png
logo: https://weechat.org/media/images/weechat_logo_large.png
updated: '2026-12-13'
repo_stars: 3432
repo_stars_recent: 1
repo_updated: "2026-12-22"
repo_created: "2014-03-03"
repo_release: "v4.10.6"
repo_release_date: "2026-12-13"
---
