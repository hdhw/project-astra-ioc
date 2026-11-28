<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# QakBot

> Modular banking trojan active since at least 2007 that evolved into a
> major ransomware delivery agent. (MITRE, DOJ)

## Overview

- **Aliases:** Qakbot, QBot, Pinkslipbot (Malpedia); MITRE S0650
- **Category:** Banking trojan / loader
- **Platform:** Windows
- **First known appearance:** Active since at least 2007 (MITRE)
- **Development status:** 2023 takedown removed the botnet, not the
  follow-on access (DOJ-linked reporting, 2026 guide)
- **Tracking classification:** Reference dossier

## Technical profile

Per Malpedia, a modular information stealer historically known as a banking
trojan and operating as a loader that uses C2 servers for payload targeting
and download.

## Capabilities and behavior

As a loader it became a ransomware on-ramp: the US DOJ links QakBot access
to Conti, ProLock, Egregor, REvil, MegaCortex, Black Basta and Cactus. The
2026 guide's key defensive point: QakBot is malware, not a single actor; a
core group develops it while separate affiliates and initial access brokers
sell the access, so a takedown of the botnet hits developers and
distributors while ransomware crews simply find another loader.

## MITRE ATT&CK

Tracked as QakBot, Software [S0650](https://attack.mitre.org/software/S0650/).

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.qakbot tag.

## Detection and analysis

Behavioral detection centers on the loader stage and the injected Office
document delivery chains that dominated its 2022-2023 campaigns. The
affiliate structure means loaders rotate quickly; hunt on behavior, not
on one campaign's infrastructure.

## References

1. Malpedia, QakBot family page
2. MITRE ATT&CK, QakBot (S0650)
3. NHI Mgmt Group, QakBot guide (2026-11-20; AI-assisted editorial, DOJ
   links cited there)

## Last reviewed

2026-11-28
