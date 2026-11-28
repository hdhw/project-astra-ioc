<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Mars Stealer

> Oski Stealer's improved successor, with a taste for crypto wallets and
> 2FA plugins. (Malpedia, ANY.RUN)

## Overview

- **Aliases:** Mars Stealer (Malpedia: win.mars_stealer)
- **Category:** Infostealer, MaaS
- **Platform:** Windows (ASM/C)
- **First known appearance:** First identified June 2021 (ANY.RUN)
- **Tracking classification:** Reference dossier

## Technical profile

3xp0rt describes it as an improved successor of Oski Stealer, supporting
stealing from current browsers and targeting cryptocurrencies and 2FA
plugins. ANY.RUN: written in ASM/C, initially sold through dark-web
forums as a malware-as-a-service on a subscription basis, sharing
features with Oski, Arkei and Vidar. Commonly dropped by loaders; one
distribution pattern handed victims a .zip containing the sample after a
"download" click.

## Capabilities and behavior

Collects sensitive information from browsers and cryptocurrency wallets
for transmission to attackers. It appeared to stop functioning in 2022
with reports of unresponsive developers, but evidence suggests the
original creators remained active in 2024 (ANY.RUN).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.mars_stealer
tag.

## Detection and analysis

Shared lineage with Oski/Arkei/Vidar means config-format overlap across
that stealer line; see [AZORult](../AZORult/) and
[Raccoon](../Raccoon/) for peers of the same era.

## References

1. Malpedia, Mars Stealer family page (3xp0rt summary)
2. ANY.RUN malware trends, Mars Stealer (2026-09-10)

## Last reviewed

2026-11-28
