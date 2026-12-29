---
name: gloomberb
category: Data Processing
short_description: Open-source market research, in your terminal.
description: >-
  Gloomberb is a terminal-based market-research tool that aggregates quotes,
  charts, financial statements, options chains and news for stocks, allowing
  analysts to view market data without leaving the command line.


  The command palette lets users invoke functions like DES AAPL for company
  overviews, GP NVDA for price charts, and ALRT for custom alerts, while the
  heat-map view and volatility surface pane provide visual market summaries.


  The plugin system enables adding new panes, data sources or broker
  integrations, and the application can output JSON or CSV for scripting,
  running on macOS, Linux and Windows terminals.
repository_url: https://github.com/gloom-sh/gloomberb
website: https://gloom.sh
author: gloom-sh
license: MIT
language: TypeScript
installation:
  - method: script
    command: curl -fsSL gloom.sh/install | bash
  - method: other
    command: bun install -g @gloom-sh/terminal
  - method: aur
    command: yay -S gloomberb-bin
  - method: eget
    command: eget vincelwt/gloomberb
  - method: powershell
    command: irm https://gloom.sh/install.ps1 | iex
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - finance
  - market-data
  - open-source-finance
  - portfolio-tracker
  - stocks
  - terminal
  - tui
media: https://raw.githubusercontent.com/gloom-sh/gloomberb/main/docs/assets/gloom-terminal.webp
logo: https://cli.masoko.net/uploads/gloomberb/logo.svg
updated: '2026-12-24'
repo_stars: 2967
repo_stars_recent: 8
repo_updated: "2026-12-29"
repo_created: "2026-03-25"
repo_release: "v0.21.10"
repo_release_date: "2026-12-29"
---
