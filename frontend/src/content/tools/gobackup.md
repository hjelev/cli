---
name: gobackup
category: Backup, Sync & Transfer
short_description: 🗄 CLI tool for backup your databases, files to cloud storages in schedully.
description: >-
  gobackup is a CLI backup utility that works with databases, files, and various
  cloud storage services, solving the problem of scheduled, automated off-site
  backups for application servers.


  The perform command triggers an immediate backup, the start command launches a
  daemon that respects cron-style schedules, and the built-in Web UI provides a
  browser-based view of backup jobs and logs.


  Configuration is read from YAML files in user or system directories, supports
  encryption and tar-based compression, and the daemon handles HUP for
  hot-reloading and QUIT for graceful shutdown.
repository_url: https://github.com/gobackup/gobackup
website: https://gobackup.github.io
author: gobackup
license: MIT
language: Go
installation:
  - method: brew
    command: brew install gobackup
  - method: eget
    command: eget gobackup/gobackup
  - method: script
    command: curl -sSL https://gobackup.github.io/install | sh
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - backup
  - cli
  - go
  - mysql
  - postgresql
  - redis
media: https://cli.masoko.net/uploads/gobackup/media.png
logo: https://cli.masoko.net/uploads/gobackup/logo.png
updated: '2026-12-14'
repo_stars: 3100
repo_stars_recent: 0
repo_updated: "2026-12-08"
repo_created: "2017-09-06"
repo_release: "v3.1.1"
repo_release_date: "2026-07-06"
---
