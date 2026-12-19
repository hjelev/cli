---
name: irssi
category: Email, Chat & Feeds
short_description: The client of the future
description: >-
  Irssi is a modular, text-mode chat client that connects to IRC networks and,
  via optional modules, to protocols such as ICB, SILC, XMPP, PSYC, and Quassel,
  replacing GUI messengers in terminal environments.


  The client offers built-in IRC commands, a /HELP system for syntax reference,
  Perl-based scripting hooks, and loadable modules that extend functionality to
  additional chat networks.


  Installation relies on Meson and Ninja, requires glib-2.32+, OpenSSL and
  ncurses/terminfo, and supports user-customizable themes and scripts on
  Unix-like platforms.
repository_url: https://github.com/irssi/irssi
website: https://irssi.org
author: irssi
license: Other
language: C
installation:
  - method: apt
    command: apt install irssi
  - method: pacman
    command: pacman -S irssi
  - method: dnf
    command: dnf install irssi
  - method: zypper
    command: zypper in irssi
  - method: apk
    command: apk add irssi
  - method: brew
    command: brew install irssi
platforms:
  - Linux
  - macOS
tags:
  - irc
  - irc-client
  - irc-protocol
  - irssi
media: https://cli.masoko.net/uploads/irssi/media.png
logo: https://irssi.org/_static/logo_dark.png
updated: '2026-12-14'
repo_stars: 3179
repo_stars_recent: 0
repo_updated: "2026-11-06"
repo_created: "2014-05-30"
repo_release: "1.4.5"
repo_release_date: "2023-10-03"
---
