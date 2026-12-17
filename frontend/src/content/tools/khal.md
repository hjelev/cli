---
name: khal
category: Productivity
short_description: 📆 CLI calendar application
description: >-
  khal is a terminal calendar program that reads and writes iCalendar files via
  vdir, enabling users to manage personal events locally and synchronize them
  with CalDAV servers through vdirsyncer.


  ikhal provides an interactive browsing view for calendars, the "add" command
  creates new events quickly, and the "list" command displays upcoming
  appointments in customizable date ranges.


  configuration is handled through a TOML file that defines calendars, colors,
  and default views, and the tool runs on major Unix-like operating systems with
  Python 3.10+ support.
repository_url: https://github.com/pimutils/khal
website: https://khal.readthedocs.io/
author: pimutils
license: MIT
language: Python
installation:
  - method: pip
    command: pip install git+https://github.com/pimutils/khal
  - method: apt
    command: apt install khal
  - method: pacman
    command: pacman -S khal
  - method: dnf
    command: dnf install khal
  - method: yum
    command: yum install khal
  - method: zypper
    command: zypper install khal
  - method: brew
    command: brew install khal
  - method: pkg
    command: pkg install py-khal
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - calendar
  - icalendar
  - python
  - terminal
media: https://lostpackets.de/images/khal.png
logo: http://fav.farm/%F0%9F%93%86
updated: '2026-12-14'
repo_stars: 3107
repo_stars_recent: 2
repo_updated: "2026-12-14"
repo_created: "2013-08-25"
repo_release: "v0.11.3"
repo_release_date: "2024-02-12"
---
