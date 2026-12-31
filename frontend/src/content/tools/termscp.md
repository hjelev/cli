---
name: termscp
category: Backup, Sync & Transfer
short_description: >-
  🖥  A feature rich terminal UI file transfer and explorer with support for
  SCP/SFTP/FTP/S3/SMB/WebDAV
description: >-
  termscp is a terminal UI file transfer explorer that works with local and
  remote filesystems, supporting protocols such as SCP, SFTP, FTP, S3, SMB and
  WebDAV to simplify cross-machine file operations.


  The explorer lets users create, rename, delete and search files, open them in
  external editors via the V key, and synchronize changes with the remote host,
  while built-in bookmarks and recent connections streamline host selection.


  Its configuration system offers theme selection, custom file-explorer
  formatting, sortable columns and key-binding customization, and the
  application runs on Linux, macOS, Windows, FreeBSD and NetBSD.
repository_url: https://github.com/veeso/termscp
website: https://termscp.rs
author: veeso
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install --locked termscp
  - method: pacman
    command: pacman -S termscp
  - method: nix
    command: nix-env -iA termscp
  - method: brew
    command: brew install veeso/termscp/termscp
  - method: pkg
    command: pkg install termscp
  - method: scoop
    command: scoop install termscp
  - method: choco
    command: choco install termscp
  - method: eget
    command: eget veeso/termscp
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - aws-s3
  - command-line-tool
  - command-line-utility
  - ftp-client
  - ratatui
  - rust
  - rust-crate
  - rust-lang
  - scp
  - sftp
  - sftp-client
  - ssh-client
  - terminal
  - terminal-app
  - tui
  - utility
  - winscp
  - winscp-equivalent-for-linux
  - winscp-for-linux
  - winscp-for-mac
media: >-
  https://raw.githubusercontent.com/veeso/termscp/main/assets/images/explorer.gif
logo: https://raw.githubusercontent.com/veeso/termscp/main/assets/images/termscp.svg
updated: '2026-12-14'
repo_stars: 3205
repo_stars_recent: 12
repo_updated: "2026-11-28"
repo_created: "2020-11-07"
repo_release: "v1.2.3"
repo_release_date: "2026-11-28"
---
