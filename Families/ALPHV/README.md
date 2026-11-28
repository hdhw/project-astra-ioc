<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# ALPHV (BlackCat)

> Rust-written ransomware-as-a-service family active since November 2021,
> cross-platform including ESXi and NAS devices. (Malpedia, CloudSEK)

## Overview

- **Aliases:** ALPHV, BlackCat, Noberus (Malpedia: win.blackcat)
- **Category:** Ransomware, RaaS
- **Platform:** Windows, Linux (Debian, Ubuntu, ReadyNAS, Synology),
  VMware ESXi
- **First known appearance:** Observed in attacks since November 18, 2021
  (Malpedia)
- **Tracking classification:** Reference dossier

## Technical profile

Written in Rust and deployed as part of Ransomware-as-a-Service
operations. Ships as a command-line tool run with different arguments
(CloudSEK). Encryption configurable between AES and ChaCha20.

## Capabilities and behavior

To maximize ransomed data it deletes volume shadow copies, stops processes
and services, and stops virtual machines on ESXi servers (Malpedia).
Double extortion: encryption plus data theft, with a companion .NET
stealer, ExMatter, developed by the same group, used to download files
from victim machines (CloudSEK). Privilege preparation includes a UAC
bypass abusing Microsoft COM and thread-based preparation via
CreateThread.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.blackcat tag.

## Detection and analysis

The Rust toolchain and the cross-platform builds (ESXi, NAS) are the
defensive headline: ransomware preparedness now has to cover
virtualization and storage hosts, not just Windows. Pair with a
shadow-copy protection policy, since VSS deletion is a documented first
move.

## References

1. Malpedia, BlackCat family page
2. CloudSEK, Technical analysis of ALPHV/BlackCat ransomware (2023-05-22)

## Last reviewed

2026-11-28
