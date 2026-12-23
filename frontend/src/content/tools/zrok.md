---
name: zrok
category: SSH & Remote Access
short_description: Secure internet sharing made simple.
description: >-
  zrok is a command-line utility that creates secure, zero-trust tunnels for web
  services, files, and arbitrary TCP/UDP endpoints, eliminating the need for
  firewall or port-forwarding configuration.  


  The share command supports public and private modes, the backend-mode flag
  enables drive-based file sharing, and the enable subcommand activates an
  account for immediate use.  


  The underlying OpenZiti overlay provides end-to-end encryption, peer-to-peer
  connection fallback, and cross-platform binaries that can also be self-hosted
  on devices ranging from Raspberry Pi to enterprise servers.
repository_url: https://github.com/openziti/zrok
website: https://zrok.io
author: openziti
license: Apache-2.0
language: Go
installation:
  - method: brew
    command: brew install zrok
  - method: other
    command: https://docs.zrok.io/docs/guides/install/windows/
  - method: other
    command: https://docs.zrok.io/docs/guides/install/linux/
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - file-sharing
  - golang
  - network
  - peer-to-peer
  - reverse-proxy
  - security
  - zero-trust
media: >-
  https://raw.githubusercontent.com/openziti/zrok/main/website/docs/images/zrok_share_public.png
logo: https://netfoundry.io/docs/img/zrok-1.0.0-rocket-purple.svg
updated: '2026-12-10'
repo_stars: 4865
repo_stars_recent: 13
repo_updated: "2026-12-22"
repo_created: "2022-07-18"
repo_release: "v2.0.12"
repo_release_date: "2026-12-09"
comments: []
---
