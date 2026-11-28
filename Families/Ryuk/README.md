<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Ryuk

> Big-game ransomware operated by Wizard Spider's Grim Spider subset since
> August 2018, with code shared with Hermes. (Malpedia, CrowdStrike via
> Malpedia)

## Overview

- **Aliases:** Ryuk (Malpedia: win.ryuk)
- **Category:** Ransomware
- **Platform:** Windows
- **First known appearance:** Operated since August 2018 (CrowdStrike, via
  Malpedia)
- **Attribution:** Wizard Spider, specifically the Grim Spider subset
  targeting large organizations for high-ransom returns; Wizard Spider
  also operated TrickBot, with Lunar Spider running the BokBot
  credential-theft layer
- **Tracking classification:** Reference dossier

## Technical profile

Encrypts victims' files and demands a bitcoin ransom. Cybersecurity
analysts found Ryuk and the Hermes ransomware share pieces of code
(Malpedia).

## Capabilities and behavior

High-ransom big-game targeting of companies and professional environments.
The broader Wizard Spider operation is a chain: TrickBot (banking trojan)
and BokBot/IcedID (webinjects, malware distribution) feed access that
Ryuk monetizes. See [TrickBot](../TrickBot/), [IcedID](../IcedID/) and
[Conti](../Conti/), the later evolution of the same ecosystem.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.ryuk tag.

## Detection and analysis

Detection value sits in the ecosystem, not the binary: catching TrickBot
or IcedID stages usually pre-empts the Ryuk deployment. Ryuk itself is
historical; its operator lineage continued under Conti.

## References

1. Malpedia, Ryuk family page
2. Malpedia, Wizard Spider actor page (CrowdStrike group structure)

## Last reviewed

2026-11-28
