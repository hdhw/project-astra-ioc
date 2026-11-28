<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Lumma

> C-language MaaS stealer sold on Russian-language forums since 2022,
> disrupted by Microsoft and law enforcement in May 2025.
> (Malpedia, Microsoft)

## Overview

- **Aliases:** Lumma Stealer, LummaC2 (Malpedia: win.lumma)
- **Category:** Infostealer, MaaS
- **Platform:** Windows
- **First known appearance:** Available through a MaaS model on
  Russian-speaking forums since at least August 2022
- **Attribution:** Believed developed by threat actor "Shamel" (alias
  "Lumma"); Microsoft tracks the developer and C2 maintainer as
  Storm-2477
- **Tracking classification:** Reference dossier

## Technical profile

An information stealer written in C (Malpedia; Microsoft describes the
core malware as a combination of C++ and ASM), designed as a MaaS
offering where buyers use a panel to build the binary and manage C2
communications and stolen information (Microsoft). It targets
cryptocurrency wallets and 2FA browser extensions first, then steals
sensitive information from the machine, exfiltrating via HTTP POST
requests using the user agent "TeslaBrowser/5.5". A non-resident loader
can deliver additional payloads via EXE, DLL and PowerShell.

## Capabilities and behavior

Microsoft observed persistent growth and operational sophistication
over the year before its May 21, 2025 post, with multiple financially
motivated actors using it across industries; Microsoft, with industry
partners and international law enforcement, facilitated the disruption
of Lumma infrastructure.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.lumma tag;
the "TeslaBrowser/5.5" user agent is a standing hunt key.

## Detection and analysis

Post-disruption expect fragmented rebuilds of the MaaS panel; treat
"Lumma" samples as a product family rather than one actor. See
[StealC-era peers](../Atomic/) and [Mars](../Mars/) for the stealer
tier it competes in.

## References

1. Malpedia, Lumma Stealer family page
2. Microsoft Security Blog, "Lumma Stealer: Breaking down the delivery
   techniques and capabilities of a prolific infostealer" (2025-05-21)

## Last reviewed

2026-11-28
