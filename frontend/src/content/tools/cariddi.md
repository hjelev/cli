---
name: cariddi
category: Security
short_description: >-
  Take a list of domains, crawl urls and scan for endpoints, secrets, api keys,
  file extensions, tokens and more
description: >-
  cariddi is a command-line scanner that accepts a list of domains, crawls their
  URLs and extracts endpoints, secrets, API keys, file extensions and other
  artefacts for reconnaissance.


  The -intensive flag expands crawling to subdomains, the -s option activates
  secret hunting with custom regex files via -sf, and the -e switch enumerates
  juicy endpoints while respecting ignore lists.


  The -proxy parameter enables HTTP or SOCKS5 proxy usage, -c adjusts
  concurrency up to 200 requests, and output can be formatted as plain text,
  JSON, HTML or written to files with -ot and -oh.
repository_url: https://github.com/edoardottt/cariddi
website: https://edoardottt.com/
author: edoardottt
license: GPL-3.0
language: Go
installation:
  - method: pacman
    command: pacman -Syu cariddi
  - method: snap
    command: sudo snap install cariddi
  - method: nix
    command: nix-env -iA cariddi
  - method: brew
    command: brew install cariddi
  - method: go
    command: go install github.com/edoardottt/cariddi/cmd/cariddi@latest
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - bugbounty
  - crawler
  - crawling
  - endpoint-discovery
  - endpoints
  - golang
  - infosec
  - osint
  - penetration-testing
  - pentesting
  - recon
  - reconnaissance
  - redteam
  - scraper
  - secret-keys
  - secret-scanning
  - secrets-detection
  - security
  - security-tools
  - web-scraping
media: https://raw.githubusercontent.com/edoardottt/images/main/cariddi/cariddi.gif
logo: https://cli.masoko.net/uploads/cariddi/logo.png
updated: '2026-12-12'
repo_stars: 3985
repo_stars_recent: 0
repo_updated: "2026-12-03"
repo_created: "2021-04-27"
repo_release: "v1.4.6"
repo_release_date: "2026-03-29"
---
