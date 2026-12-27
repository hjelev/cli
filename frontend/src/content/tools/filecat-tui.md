---
name: filecat-tui
category: File Management
short_description: Two-panel terminal file manager with file previews and a review step before copying or moving files.
description: >-
  filecat-tui is the terminal edition of FileCat. It shows the source and
  destination side by side and works in a local terminal or on a machine you
  connect to over SSH. Press F5 to review the paths before copying, and F12 to
  check the operation afterward. File previews and archive browsing are built in.


  The APT command below assumes you have added the signed FileCat repository.
  The official website has the setup steps and the other install options.
repository_url: https://github.com/benny-cz/FileCat
website: https://www.filecat.eu/filecat-tui/
author: benny-cz
license: MIT
language: C#
installation:
  - method: apt
    command: sudo apt install filecat-tui
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - file-manager
  - tui
  - dual-pane
  - ssh
  - file-preview
media: https://www.filecat.eu/screenshots/terminal/filecat-tui-copy-review.png
logo: https://www.filecat.eu/filecat-icon-72.png
updated: '2026-12-27'
---
