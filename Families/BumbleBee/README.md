<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# BumbleBee

> ISO-delivered custom loader named for its unique "bumblebee" user-agent,
> tied to the Conti/TrickBot operator ecosystem. (Malpedia, Google TAG,
> ANY.RUN)

## Overview

- **Aliases:** BumbleBee, Bumblebee (Malpedia: win.bumblebee)
- **Category:** Loader
- **Platform:** Windows
- **First known appearance:** 2021 (ANY.RUN)
- **Attribution:** Often used by threat actors linked to the Conti and
  TrickBot cybercrime groups (ANY.RUN)
- **Tracking classification:** Reference dossier

## Technical profile

Delivered by an ISO file containing a DLL with a custom loader; named for
its unique user-agent "bumblebee" (Malpedia, Google TAG analysis). At the
time of Google TAG's analysis it was observed fetching Cobalt Strike
payloads. Configuration data is encrypted with an RC4 key, letting it
adapt behavior to the environment (ANY.RUN).

## Capabilities and behavior

Core job is deploying other malware: it downloads and runs additional
payloads, historically Cobalt Strike and ransomware. Distribution runs
through phishing campaigns and email thread hijacking, and it establishes
a connection to an attacker-controlled server for command and control
(ANY.RUN).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

The literal user-agent string "bumblebee" is a documented network
indicator. No hash values verified from the sources reviewed this pass.
Feed of record: abuse.ch MalwareBazaar and ThreatFox for the
win.bumblebee tag.

## Detection and analysis

The ISO-attachment delivery chain and the unique UA make both detection
and attribution straightforward at the network layer. Ecosystem link:
post-Conti loader usage; see [Conti](../Conti/) and
[TrickBot](../TrickBot/).

## References

1. Malpedia, BumbleBee family page (Google TAG summary)
2. ANY.RUN, Bumblebee loader overview (2026-09-10)

## Last reviewed

2026-11-28
