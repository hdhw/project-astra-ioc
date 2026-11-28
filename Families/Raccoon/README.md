<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Raccoon

> MaaS information stealer active since at least 2019, sold for $75 a week
> or $200 a month at its height. (MITRE, Malpedia)

## Overview

- **Aliases:** Raccoon Stealer (Malpedia: win.raccoon; MITRE S1148)
- **Category:** Infostealer, MaaS
- **Platform:** Windows
- **First known appearance:** Active since at least 2019 (MITRE)
- **Development status:** Two activity periods: 2019 to March 2022, then a
  revised version (v2) resurfacing June 2022 (Sekoia, MITRE)
- **Tracking classification:** Reference dossier

## Technical profile

Sold in underground forums as malware-as-a-service. Version 2 was
documented in depth by Sekoia in June 2022 ("The return of the dead").

## Capabilities and behavior

Per Malpedia: gathers passwords, browser cookies and autofill data, and
cryptowallet details, and records system information including IP addresses
and geolocation.

## MITRE ATT&CK

Tracked as Raccoon Stealer, Software
[S1148](https://attack.mitre.org/software/S1148/).

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.raccoon tag.

## Detection and analysis

Lineage matters for detection: the 2022 restart changed the codebase
between v1 and v2, so rules for one generation miss the other. StealC's
developer later cited Raccoon as a design influence (see
[StealC](../StealC/)), and early v2 build chatter overlapped the RedLine
ecosystem; classify on generation before comparing configs.

## References

1. MITRE ATT&CK, Raccoon Stealer (S1148)
2. Malpedia, Raccoon family page
3. Sekoia TDR, Raccoon Stealer v2 analyses (2022-06)

## Last reviewed

2026-11-28
