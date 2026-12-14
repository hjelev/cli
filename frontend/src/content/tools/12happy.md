---
name: 12happy
category: Networking
short_description: >-
  Is it down or is it you? Check a URL from New York, Amsterdam and Tel Aviv
  at once, from the terminal.
description: >-
  12happy checks a URL from three locations at once and prints, for each one,
  whether it answered, the HTTP status and the response time, then the SSL
  certificate's days left.  

  * --json gives machine-readable output for scripts.  

  * The exit code is 1 when a location gets no answer (2 for usage or API
  errors), so it works as a post-deploy smoke test in CI.  

  No account or API key is needed; the checks run on 12happy's free hosted
  check API.
repository_url: https://github.com/12happyhq/12happy-cli
website: https://www.12hpy.com/
author: 12happyhq
license: MIT
language: JavaScript
installation:
  - method: npm
    command: npx 12happy check example.com
  - method: npm
    command: npm install -g 12happy
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - http
  - uptime
  - ssl
  - networking
  - smoke-test
  - ci
  - nodejs
---
