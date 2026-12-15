---
name: moltskin-browser
category: Development Tools
short_description: Run browser checks with separate Chromium profiles for each test user
description: >-
  The Moltskin Browser CLI runs a batch of browser actions from standard input in
  a named, local Chromium profile. For example, check a project in the owner's
  session, then compare the same page as a member without signing either out.
  A page snapshot gives each control a short reference for the next step.
  Profiles keep cookies and storage separate and support configurable browser
  fingerprints. The Python package supplies the CLI. To drive the browser,
  install and start the Moltskin desktop app as well.
repository_url: https://github.com/yushui2022/Moltskin-Browser
website: https://pypi.org/project/moltskin/
author: yushui2022
license: MIT
language: Python
installation:
  - method: pip
    command: pip install moltskin
  - method: uv
    command: uv tool install moltskin
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - chromium
  - browser
  - testing
  - automation
  - qa
media: https://raw.githubusercontent.com/yushui2022/Moltskin-Browser/main/docs/screenshots/en/overview.png
logo: https://raw.githubusercontent.com/yushui2022/Moltskin-Browser/main/docs/logo.png
updated: '2026-12-15'
---
