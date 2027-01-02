---
name: filecat-tui
category: File Management
short_description: Two-panel terminal file manager with file previews and a review step before copying or moving files.
description: >-
  filecat-tui is the terminal edition of FileCat. It shows the source and
  destination side by side and works in a local terminal or on a machine you
  connect to over SSH. Press F5 to review the paths before copying, and F12 to
  check the operation afterward. File previews and archive browsing are built in.


  The direct .deb install is for Debian 13 and Ubuntu 24.04 or 26.04 on x86_64.
  It needs curl and the standard distro repositories. To get future updates
  through APT, add the signed FileCat repository using the official guide.
repository_url: https://github.com/benny-cz/FileCat
website: https://www.filecat.eu/filecat-tui/
author: benny-cz
license: MIT
language: C#
installation:
  - method: binary
    command: >-
      curl -fL -o filecat-tui_1.2.0_amd64.deb
      https://www.filecat.eu/releases/1.2.0/filecat-tui_1.2.0_amd64.deb
      && printf '%s  %s\n' d469cc80fd485dfec60be9ea180e465236c28661555c15a0252ac0fad32fb1ff
      filecat-tui_1.2.0_amd64.deb | sha256sum -c -
      && sudo apt install ./filecat-tui_1.2.0_amd64.deb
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
updated: '2026-12-28'
---
