---
name: smolify
category: Music & Audio
short_description: A small, fast Spotify client for the terminal, desktop and web.
description: >-
  Smolify is a compact Spotify client that runs in a terminal or as a desktop
  window, letting Premium users stream music without the bulk of the official
  application.


  The -gui flag opens a native macOS window, the -sign-out command clears stored
  credentials, and the -debug-log option writes detailed player events to a log
  file, all while using go-librespot for playback.


  The SMOLIFY_AUDIO_BACKEND environment variable selects a specific audio
  backend such as alsa or pulse, and the binary bundles required codecs,
  supporting macOS, Linux (glibc 2.39+), and Windows.
repository_url: https://github.com/lunguini/smolify
author: lunguini
license: GPL-3.0
language: Go
installation:
  - method: brew
    command: brew install --cask lunguini/tap/smolify
  - method: binary
    command: https://github.com/lunguini/smolify/releases
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - spotify
  - music
media: >-
  https://raw.githubusercontent.com/lunguini/smolify/main/assets/smolify-loop.webp
logo: https://avatars.githubusercontent.com/u/266040138?s=200&v=4
updated: '2026-12-12'
repo_stars: 22
repo_stars_recent: 1
repo_updated: "2026-11-19"
repo_created: "2026-10-21"
repo_release: "v0.1.2"
repo_release_date: "2026-11-16"
---
