---
name: tproxy
category: Networking
short_description: A cli tool to proxy and analyze TCP connections.
description: >-
  tproxy is a command-line proxy that intercepts TCP streams between a local
  listener and a remote endpoint, enabling developers to observe and manipulate
  live network traffic.


  The tool can introduce configurable packet delays with the -d flag, enforce
  bandwidth caps via -up and -down options, and emit real-time connection
  statistics when invoked with -s.


  Its protocol-aware mode, selected with -t, supports HTTP/2, gRPC, Redis and
  MongoDB, and the entire binary runs on Windows, Linux and macOS, including
  ARM64 Docker images.
repository_url: https://github.com/kevwan/tproxy
website: https://go-zero.dev
author: kevwan
license: MIT
language: Go
installation:
  - method: go
    command: go install github.com/kevwan/tproxy@latest
  - method: brew
    command: brew install tproxy
  - method: scoop
    command: scoop install tproxy
  - method: docker
    command: >-
      $ docker run --rm -it -p <listen-port>:<listen-port> -p
      <remote-port>:<remote-port> kevinwan/tproxy:v1 tproxy -l 0.0.0.0 -p
      <listen-port> -r host.docker.internal:<remote-port>
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - charles
  - connection
  - grpc
  - monitoring-tool
  - proxy
  - relay
  - tcp
  - tcpdump
  - wireshark
media: https://cli.masoko.net/uploads/tproxy/media.png
logo: https://go-zero.dev/_astro/logo.D3t9r_YR_uToCh.webp
updated: '2026-12-12'
repo_stars: 3711
repo_stars_recent: 0
repo_updated: "2026-12-14"
repo_created: "2022-06-14"
repo_release: "v0.9.2"
repo_release_date: "2025-12-25"
---
