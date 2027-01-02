---
name: miru
category: Utilities & Other
short_description: Zooming daemon for wayland
description: >-
  miru is a lightweight Wayland zooming daemon designed to fill the ecosystem
  gap for a reliable screen magnifier. It runs quietly in the background to
  handle smooth zooming interactions via keybinds, and includes miructl—a
  platform-agnostic companion CLI for seamlessly toggling modes on the fly.

  Beyond standard scaling, miru features a dedicated spotlight mode that
  highlights your cursor while dimming the surrounding area for a
  distraction-free, focused viewpoint. Fully customizable via a TOML
  configuration file, you can fine-tune parameters such as your preferred zoom
  factor, zoom step, spotlight radius, and dimming intensity to suit your
  workflow. It also has an annotation mode which allows users to draw shapes
  like rectangles, ellipses,    circles and even type text.
repository_url: https://codeberg.org/Vaishnav-Sabari-Girish/miru
website: https://blog.vaishnavs.is-a.dev/miru/
author: Vaishnav-Sabari-Girish
license: MIT
language: C
installation:
  - method: aur
    command: paru -S miru-zoom
  - method: aur
    command: paru -S miru-zoom-git
  - method: dnf
    command: sudo dnf copr enable vaishnavs/miru && sudo dnf install miru
  - method: brew
    command: >-
      brew tap Vaishnav-Sabari-Girish/taps
      https://codeberg.org/Vaishnav-Sabari-Girish/homebrew-taps && brew install
      Vaishnav-Sabari-Girish/taps/miru
  - method: nix
    command: nix profile add git+https://codeberg.org/Vaishnav-Sabari-Girish/miru
  - method: apk
    command: >-
      echo "https://dl-cdn.alpinelinux.org/alpine/edge/testing" | sudo tee -a
      /etc/apk/repositories && sudo apk update && sudo apk add miru
  - method: apk
    command: >-
      echo "@testing https://dl-cdn.alpinelinux.org/alpine/edge/testing" | sudo
      tee -a /etc/apk/repositories && sudo apk update && sudo apk add
      miru@testing
  - method: zypper
    command: >-
      sudo zypper addrepo
      https://download.opensuse.org/repositories/home:/vaishnavs/openSUSE_Tumbleweed/home:vaishnavs.repo
      && sudo zypper refresh && sudo zypper install miru
platforms:
  - Linux
tags:
  - cli
  - daemon
  - zoom
  - wayland
media: https://codeberg.org/Vaishnav-Sabari-Girish/miru/raw/commit/8f4052f72beac56d7609d01fd7445ea9af406739/miru_img.png
logo: https://cli.masoko.net/uploads/miru/logo.svg
updated: '2027-01-01'
repo_stars: 16
repo_stars_recent: 0
repo_updated: "2026-12-25"
repo_created: "2026-08-07"
repo_release: "v0.17.0"
repo_release_date: "2026-12-20"
repo_badge: true
comments: []
---
