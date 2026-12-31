---
name: AdGuardian-Term
category: Networking
short_description: >-
  🛡️ Terminal-based, real-time traffic monitoring and statistics for your
  AdGuard Home instance
description: >-
  AdGuardian-Term is a terminal-based dashboard that connects to an AdGuard Home
  DNS server, providing live visibility into network queries and helping
  administrators track blocked, allowed, and filtered traffic in real-time.


  Real-time Query Monitoring streams each DNS request, Block and Allow Stats
  summarize counts of filtered versus permitted lookups, and Top Domain
  Statistics rank the most queried hostnames across categories today.


  Configuration via command-line flags, environment variables, or Docker
  environment lets users specify AdGuard IP, port, credentials, and refresh
  intervals, while the Rust-compiled binary runs with no external dependencies
  on any.
repository_url: https://github.com/Lissy93/AdGuardian-Term
website: https://adguardian.as93.net
author: lissy93
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install adguardian
  - method: scoop
    command: scoop install extras/adguardian
  - method: docker
    command: docker run -it lissy93/adguardian
  - method: aur
    command: yay -Syu adguardian
  - method: script
    command: >-
      bash <(curl -sL
      https://raw.githubusercontent.com/Lissy93/AdGuardian-Term/main/quick-start.sh)
platforms:
  - Linux
  - macOS
tags:
  - adguard
  - dns
  - rust
  - terminal
  - tui
media: https://adguardian.as93.net/images/screen-record.gif
logo: https://adguardian.as93.net/favicon.png
updated: '2026-12-29'
repo_stars: 1707
repo_stars_recent: 1
repo_updated: "2026-11-13"
repo_created: "2023-05-25"
repo_release: "1.8.0"
repo_release_date: "2026-10-06"
---
