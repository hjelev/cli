---
name: ghq
category: Git
short_description: Remote repository management made easy
description: >-
  ghq is a command-line utility that works with Git, Mercurial, Subversion and
  other VCS hosts to organize remote repository clones under a configurable root
  directory, eliminating ad-hoc clone locations.


  The ghq get command clones or updates repositories with options like
  --shallow, --bare and --partial, ghq list can filter results with -e or show
  full paths with -p, and ghq migrate relocates existing clones into the ghq
  hierarchy.


  Configuration is stored in Git’s own config files using variables such as
  ghq.root, ghq.user and URL-specific sections, and the tool respects
  environment overrides like GHQ_ROOT across Linux, macOS and Windows.
repository_url: https://github.com/x-motemen/ghq
author: x-motemen
license: MIT
language: Go
installation:
  - method: pacman
    command: pacman -S ghq
  - method: apk
    command: apk add ghq
  - method: nix
    command: nix-shell -p ghq
  - method: brew
    command: brew install ghq
  - method: port
    command: sudo port install ghq
  - method: pkg
    command: pkg install ghq
  - method: scoop
    command: scoop install ghq
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - repository-management
  - fzf
media: https://cli.masoko.net/uploads/ghq/media.png
logo: https://avatars.githubusercontent.com/u/59959981?s=200&v=4
updated: '2026-12-12'
repo_stars: 3861
repo_stars_recent: 13
repo_updated: "2026-12-21"
repo_created: "2013-02-05"
repo_release: "v1.12.0"
repo_release_date: "2026-11-03"
---
