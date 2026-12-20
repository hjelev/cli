---
name: rsync
category: Backup, Sync & Transfer
short_description: >-
  An open source utility that provides fast incremental file transfer. It also
  has useful features for backup and restore operations among man
description: >-
  Fast incremental syncing: Transfers only changed file data and directory trees
  to speed up local and remote file synchronization.  


  Backup and restore support: Handles backups, restores, permissions, symlinks,
  and file filtering across systems.  


  Open-source C utility: Maintained by the RsyncProject on GitHub and documented
  at rsync.samba.org.
repository_url: https://github.com/RsyncProject/rsync
website: https://rsync.samba.org
author: RsyncProject
license: Other
language: C
installation:
  - method: apt
    command: apt-get install rsync
  - method: pacman
    command: pacman -S rsync
  - method: dnf
    command: dnf install rsync
  - method: yum
    command: yum install rsync
  - method: zypper
    command: zypper install rsync
  - method: apk
    command: apk add rsync
  - method: brew
    command: brew install rsync
  - method: port
    command: sudo port install rsync
  - method: scoop
    command: scoop install cwrsync
  - method: choco
    command: choco install rsync
  - method: winget
    command: winget install rsync
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - rsync
  - cli
  - file-sync
  - backup
  - incremental-transfer
logo: https://cli.masoko.net/uploads/rsync/logo.png
updated: '2026-12-10'
repo_stars: 5437
repo_stars_recent: 23
repo_updated: "2026-12-20"
repo_created: "2020-05-25"
repo_release: "v3.5.2"
repo_release_date: "2026-11-03"
comments: []
---
