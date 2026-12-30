---
name: RTG
category: Email, Chat & Feeds
short_description: >-
  RTG — a fast, cross-platform Telegram TUI client in Rust, with a CLI for AI
  agents
description: >-
  RTG — a fast, vim-like Telegram client for the terminal (Telegram TUI/CLI),
  written in Rust on TDLib. Just chats and messages: no stories, no ads.
  Cross-platform: Linux, macOS, Windows. Comes with a CLI for AI agents.


  RTG strips Telegram down to its core — chats and messages. That's it. No
  stories. No ads. No notifications. Enjoy the silence.


  ## Features


  - Chat list with unread counters, folders and archive

  - Search: quick search in the chat list, global search across chats, contacts
  and messages, search inside the open chat

  - Forum topics

  - Read, send, reply to, edit, delete and copy messages

  - Forward messages to other chats

  - Write long messages in your own editor (`$VISUAL` / `$EDITOR`)

  - Reactions

  - Voice messages, recorded with `ffmpeg`

  - Send files from a built-in file picker

  - Download and save files, with a size limit for auto-download

  - Open attachments and links in your own apps (mailcap-style handlers)

  - Chat and message info

  - Single-column layout for narrow windows

  - Vim-like keys, every one remappable

  - Built-in updater: `rtg update`


  ## CLI for AI agents


  Claude Code, Codex and others can read and send your messages through `rtg
  agent`. You choose how much an agent may do: nothing, reading only, or reading
  and sending. See [Agent
  commands](https://github.com/bercly0b/rtg/blob/main/docs/AGENT-COMMANDS.md).
repository_url: https://github.com/bercly0b/rtg
website: https://rozov1.xyz/projects/rtg/
author: bercly0b
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install --locked rtg-tui
  - method: brew
    command: brew install bercly0b/rtg/rtg
  - method: powershell
    command: >-
      powershell -ExecutionPolicy Bypass -c "irm
      https://github.com/bercly0b/rtg/releases/latest/download/rtg-tui-installer.ps1
      | iex"
  - method: script
    command: >-
      curl --proto '=https' --tlsv1.2 -LsSf
      https://github.com/bercly0b/rtg/releases/latest/download/rtg-tui-installer.sh
      | sh
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - telegram
  - tui
  - cli
  - chat
  - vim
  - ratatui
  - rust
  - ai-agents
media: https://raw.githubusercontent.com/bercly0b/rtg/main/docs/assets/readme-demo.gif
logo: https://raw.githubusercontent.com/bercly0b/rtg/main/docs/assets/logo/rtg-logo-tile-512.png
updated: '2026-12-24'
repo_stars: 37
repo_stars_recent: 5
repo_updated: "2026-12-30"
repo_created: "2026-02-16"
repo_release: "v0.5.0"
repo_release_date: "2026-12-30"
---
