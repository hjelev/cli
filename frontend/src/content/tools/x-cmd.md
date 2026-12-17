---
name: x-cmd
category: Shell & Terminal
short_description: Shell Superpowers for AI Agents.
description: >-
  x-cmd is a POSIX-shell toolkit that supplies over 300 native modules and 600
  on-demand CLI packages for bash, zsh, ash and dash, addressing the lack of a
  modern standard library in shell environments.


  The x command loads modules such as theme, advise and openai, the env
  subcommand manages packages with install, try and gc actions, and the pkg
  system streams pre-compiled tools like jq, fzf and ripgrep without requiring
  root privileges.


  Configuration is driven by a single root script sourced into the shell,
  allowing the core (~1.1 MB) to start in under 20 ms and enabling seamless
  operation on minimal systems such as BusyBox, Alpine and BSD.
repository_url: https://github.com/x-cmd/x-cmd
website: https://x-cmd.com
author: x-cmd
license: Apache-2.0
language: Awk
installation:
  - method: aur
    command: yay -S x-cmd
  - method: brew
    command: brew install x-cmd
  - method: script
    command: eval "$(curl https://get.x-cmd.com)"
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - agent
  - ai
  - bash
  - cli
  - cloud
  - shell
  - zsh
media: https://cli.masoko.net/uploads/x-cmd/media.png
logo: https://www.x-cmd.com/dark-logo.svg
updated: '2026-12-10'
repo_stars: 4779
repo_stars_recent: 0
repo_updated: "2026-11-24"
repo_created: "2022-10-01"
repo_release: "v0.10.15"
repo_release_date: "2026-10-31"
---
