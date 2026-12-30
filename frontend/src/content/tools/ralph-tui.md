---
name: ralph-tui
category: AI
short_description: >-
  Terminal UI that runs AI coding agents in an autonomous loop through task
  lists with live monitoring.
description: >-
  Ralph TUI is a terminal UI that connects AI coding assistants such as Claude
  Code, Cursor CLI, and Gemini CLI to a task tracker, automating the execution
  of a prioritized task list without manual prompting.


  The ralph-tui run command launches the autonomous loop, ralph-tui remote add
  manages remote instances, and the real-time TUI displays subagent tracing,
  progress dashboards, and keyboard shortcuts for pausing, resuming, and
  switching views.


  Configuration is stored in TOML files and can be pushed to remote machines,
  while sandboxed execution uses bwrap on Linux or sandbox-exec on macOS, and
  the tool supports custom color themes and user-defined skill directories.
repository_url: https://github.com/subsy/ralph-tui
website: https://ralph-tui.com
author: subsy
license: MIT
language: TypeScript
installation:
  - method: script
    command: curl -fsSL https://bun.sh/install | bash
  - method: other
    command: bun install -g ralph-tui
  - method: aur
    command: yay -S ralph-tui
platforms:
  - Linux
tags:
  - orchestrator
media: https://raw.githubusercontent.com/subsy/ralph-tui/main/docs/images/ralph-tui.png
logo: https://ralph-tui.com/favicon.svg
updated: '2026-12-29'
repo_stars: 2482
repo_stars_recent: 0
repo_updated: "2026-12-27"
repo_created: "2026-01-11"
repo_release: "v0.12.0"
repo_release_date: "2026-05-13"
---
