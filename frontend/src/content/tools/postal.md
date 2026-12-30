---
name: postal
category: Email, Chat & Feeds
short_description: >-
  A keyboard-driven mail client for the terminal: Gmail, iCloud and any IMAP
  server, HTML mail with its layout, everything kept on your
description: >-
  postal is a terminal-based email client that connects to Gmail, iCloud, or any
  IMAP server, rendering HTML messages with their original layout while storing
  all data locally on the user’s machine.


  The TUI provides key-driven navigation of folders, threads and messages,
  supports mouse scrolling and clicking for link and attachment handling, and
  integrates with Neovim via a plugin that offers autocomplete for headers,
  :PostalSend for in-editor sending, and :PostalAgent for incremental draft
  review.


  Configuration is managed through a TOML file, the client can register as the
  system mailto handler, and a built-in MCP server exposes mail data and
  attachment saving through JSON-compatible shell commands for external
  automation.
repository_url: https://github.com/kryptamine/postal
website: https://postalmail.dev
author: kryptamine
license: MIT
language: Rust
installation:
  - method: script
    command: curl -fsSL https://postalmail.dev/install.sh | sh postal
platforms:
  - Linux
  - macOS
tags:
  - cli
  - email
  - email-client
  - gmail
  - imap
  - neovim
  - neovim-plugin
  - rust
  - smtp
  - terminal
  - tui
media: https://postalmail.dev/media/tour.webm
logo: https://cli.masoko.net/uploads/postal/logo.png
updated: '2026-12-28'
repo_stars: 31
repo_stars_recent: 22
repo_updated: "2026-12-29"
repo_created: "2026-11-17"
repo_release: "v0.28.0"
repo_release_date: "2026-12-29"
---
