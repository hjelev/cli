---
name: forgit
category: Git
short_description: 💤 A utility tool powered by fzf for using git interactively.
description: >-
  forgit is a shell tool that turns everyday git commands into interactive menus
  powered by fzf.  

  Fuzzy-search and preview diffs, logs, branches and stashes live in the
  terminal, then stage, check out, cherry-pick or rebase with a keypress.  

  It works with bash, zsh and fish, either through short aliases like ga, glo
  and gd or as a git forgit subcommand.
repository_url: https://github.com/wfxr/forgit
author: wfxr
license: MIT
language: Shell
installation:
  - method: brew
    command: brew install forgit
  - method: other
    command: zplug \''wfxr/forgit\''
  - method: other
    command: zgen load \''wfxr/forgit\''
  - method: other
    command: fisher install wfxr/forgit
  - method: other
    command: omf install https://github.com/wfxr/forgit
  - method: other
    command: >-
      git clone https://github.com/wfxr/forgit.git
      ${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/forgit
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - bash
  - cli
  - fish
  - fzf
  - git
  - zsh
  - zsh-plugin
media: https://raw.githubusercontent.com/wfxr/i/master/forgit-glo.png
logo: https://avatars.githubusercontent.com/u/6105425?v=4
updated: '2026-12-10'
repo_stars: 5100
repo_stars_recent: 3
repo_updated: "2026-12-02"
repo_created: "2017-11-15"
repo_release: "26.11.0"
repo_release_date: "2026-11-01"
comments: []
---
