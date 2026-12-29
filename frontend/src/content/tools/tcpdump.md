---
name: tcpdump
category: Networking
short_description: the TCPdump network dissector
description: >-
  tcpdump is a command-line packet sniffer that works with libpcap-compatible
  capture interfaces to record and display network traffic for auditing,
  troubleshooting and security analysis.


  The tool offers expressive filter expressions using Berkeley Packet Filter
  syntax, supports output in both pcap and pcapng file formats, and can print
  timestamps, protocol decodes and packet payloads with customizable verbosity
  flags.


  Its architecture relies on libpcap for cross-platform packet acquisition, and
  it compiles on a wide range of Unix-like systems as well as Windows (via
  WinPcap/Npcap), allowing integration into scripts and other analysis
  pipelines.
repository_url: https://github.com/the-tcpdump-group/tcpdump
website: https://www.tcpdump.org/
author: the-tcpdump-group
license: Other
language: C
installation:
  - method: apt
    command: apt-get install tcpdump
  - method: pacman
    command: pacman -S tcpdump
  - method: dnf
    command: dnf install tcpdump
  - method: yum
    command: yum install tcpdump
  - method: zypper
    command: zypper install tcpdump
  - method: snap
    command: sudo snap install tcpdump
  - method: brew
    command: brew install tcpdump
  - method: port
    command: sudo port install tcpdump
  - method: pkg
    command: pkg install net/tcpdump
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - auditing
  - berkeley-packet-filter
  - bpf
  - bsd-packet-filter
  - libpcap
  - packet-capture
  - pcap
  - pcapng
  - security
  - sniffer
  - tcpdump
  - troubleshooting
media: https://cli.masoko.net/uploads/tcpdump/media.png
logo: https://www.tcpdump.org/images/T-32x32.png
updated: '2026-12-14'
repo_stars: 3296
repo_stars_recent: 14
repo_updated: "2026-12-24"
repo_created: "2013-04-14"
repo_release: "tcpdump-4.99.7"
repo_release_date: "2026-09-21"
---
