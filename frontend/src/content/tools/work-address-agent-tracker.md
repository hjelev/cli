---
name: work-address-agent-tracker
category: AI
short_description: Record Claude Code, Codex and OpenClaw sessions as billable project time
description: >-
  agent-tracker is the command-line collector for Work Address. It hooks into
  Claude Code, Codex and Kimi Code, or runs as an OpenClaw plugin, and records
  each agent run against a project, so the hours show up next to people's time
  in the Work Address dashboard and in client reports. Events queue in a local
  SQLite store and sync over HTTPS; `agent-tracker status` shows queued and
  rejected counts without printing secrets. Requires Node.js 22.16+. The
  dashboard and the collector are MIT-licensed; a hosted plan is optional.
repository_url: https://github.com/work-address/dashboard
website: https://address.work/en/
author: work-address
license: MIT
language: TypeScript
installation:
  - method: npm
    command: npm install -g @work-address/agent-tracker
platforms:
  - Linux
  - macOS
tags:
  - ai-agents
  - claude-code
  - codex
  - openclaw
  - time-tracking
  - cli
media: https://i.ytimg.com/vi/83um6X8wgp0/maxresdefault.jpg
logo: https://raw.githubusercontent.com/work-address/dashboard/main/web/public/logo.png
updated: '2026-12-09'
---
