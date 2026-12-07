---
name: Agent Desk
category: AI
short_description: Local MCP server for lead consent and calling-hour checks in U.S. insurance workflows.
description: >-
  Agent Desk gives MCP clients local access to U.S. insurance lead checks.
  Start it over stdio with `npx -y @yellowstake/agent-desk` on Node.js 20.10
  or later. Supply the lead's state, consent wording and your agency's Do Not
  Call scrub result. The server returns separate outcomes with citations for
  manual calls, autodialed calls and texts. It also checks lead data and
  calculates acquisition cost per policy.
repository_url: https://github.com/yellowstake/agent-desk
website: https://yellowstake.com/tools/agent-desk
author: Yellow Stake
license: MIT
language: JavaScript
installation:
  - method: npm
    command: npm install @yellowstake/agent-desk
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - mcp
  - ai-tools
  - insurance
  - data-validation
  - nodejs
  - compliance
updated: '2026-12-04'
---
