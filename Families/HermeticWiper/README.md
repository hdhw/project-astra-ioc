<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# HermeticWiper

> Destructive wiper deployed against Ukrainian entities the day before
> Russia's February 24, 2022 invasion. (SentinelLabs, ThreatDown)

## Overview

- **Aliases:** HermeticWiper (Malpedia: win.hermeticwiper; Malwarebytes
  detection: Trojan.HermeticWiper)
- **Category:** Wiper
- **Platform:** Windows
- **First known appearance:** February 2022, against Ukrainian targets
- **Tracking classification:** Reference dossier

## Technical profile

Per SentinelLabs: a custom-written application abusing a signed driver,
`empntdrv.sys`, associated with the legitimate EaseUS Partition Master
software, to enumerate the MBR and all partitions of all physical drives
and overwrite the first 512 bytes of every MBR and partition it finds,
rendering them useless. Named for a stolen digital certificate from
Hermetica Digital Ltd (ThreatDown).

## Capabilities and behavior

Pure destruction, not ransom: no ransom note or recovery path is part of
the design. Associated with the February 2022 attacks against Ukraine
during the Russian invasion.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

Documented structural indicator: the abused signed driver name
`empntdrv.sys` (EaseUS Partition Master) loaded outside legitimate use.
No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar, win.hermeticwiper tag.

## Detection and analysis

The detection story is the driver abuse: a signed partition-management
driver loaded by an unrelated process. Wipers give no warning; the
defensive lever is blocking the driver load and protecting MBRs, not
recovery.

## References

1. Malpedia, HermeticWiper family page (SentinelLabs summary)
2. ThreatDown, HermeticWiper detailed analysis

## Last reviewed

2026-11-28
