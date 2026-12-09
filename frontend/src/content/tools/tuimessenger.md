---
name: tuimessenger
category: Email, Chat & Feeds
short_description: >-
  WhatsApp, Telegram, Slack, Instagram, Messenger and Signal in one terminal app —
  local bridges,
description: >-
  tuimessenger is a Go-based terminal user interface (TUI) chat client that
  unifies messaging networks—including WhatsApp, Telegram, Slack, Instagram,
  Messenger and Signal—in one terminal inbox.  

  It runs local bridges (built around mautrix bridges without needing Synapse)
  to keep data local with a memory footprint under 100 MB, alongside AI reply
  drafting and terminal image support via the Kitty graphics protocol.  

  Licensed under AGPL-3.0, it targets terminal workflows (such as Ghostty) and
  is distributed via release tarballs and the Arch User Repository
  (tuimessenger-bin).
repository_url: https://github.com/whyyor/tuimessenger
author: whyyor
license: AGPL-3.0
language: Go
installation:
  - method: script
    command: >-
      curl -fsSL
      https://raw.githubusercontent.com/whyyor/tuimessenger/main/install.sh | sh
  - method: brew
    command: brew install whyyor/tap/tuimessenger
  - method: aur
    command: 'yay -S tuimessenger-bin    # or paru, or any AUR helper'
platforms:
  - Linux
  - macOS
tags:
  - chat
  - cli
  - go
  - instagram
  - kitty-graphics-protocol
  - matrix
  - mautrix
  - messenger
  - privacy
  - self-hosted
  - signal
  - slack
  - telegram
  - terminal
  - tui
  - whatsapp
media: https://cli.masoko.net/uploads/tuimessenger/media.png
logo: https://github.com/whyyor/tuimessenger/raw/main/assets/icon.svg
updated: '2026-12-03'
repo_stars: 222
repo_stars_recent: 63
repo_updated: "2026-12-07"
repo_created: "2026-11-07"
repo_release: "v0.1.8"
repo_release_date: "2026-12-03"
---
