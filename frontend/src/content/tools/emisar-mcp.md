---
name: Emisar MCP bridge
category: DevOps & Cloud
short_description: CLI and MCP bridge for policy-checked infrastructure operations.
description: >-
  Emisar MCP bridge lets an authenticated operator or compatible agent discover
  scoped infrastructure tools and request operations through Emisar. Policies
  and human approvals govern what runs on self-hosted runners. The CLI and MCP
  bridge are Apache-2.0 and connect to a separately licensed Emisar control
  plane.
repository_url: https://github.com/AndrewDryga/emisar
website: https://emisar.dev/docs/mcp-reference#command-line
author: Andrew Dryga
license: Apache-2.0
language: Go
installation:
  - method: script
    command: curl -fsSL https://emisar.dev/install-mcp.sh | sudo bash
  - method: powershell
    command: irm https://emisar.dev/install-mcp.ps1 | iex
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - mcp
  - cli
  - devops
  - infrastructure
  - approvals
logo: https://cli.masoko.net/uploads/emisar-mcp/logo.svg
updated: '2026-12-28'
repo_stars: 470
repo_stars_recent: 0
repo_updated: "2026-12-31"
repo_created: "2026-05-19"
repo_release: "v0.64.0"
repo_release_date: "2026-12-04"
comments: []
---
