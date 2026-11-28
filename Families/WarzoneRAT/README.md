<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# WarzoneRAT (Ave Maria)

> Information stealer / RAT wrapped in AutoIT, with a documented
> privilege-escalation trick. (Malpedia, ANY.RUN)

## Overview

- **Aliases:** AVE_MARIA, AveMariaRAT, Warzone RAT, avemaria (Malpedia:
  win.ave_maria)
- **Category:** RAT / stealer
- **Platform:** Windows (C++, so portable to any system with a C++
  compiler per ANY.RUN)
- **Attribution:** Malpedia lists ANTHROPOID SPIDER and Anunak among
  actors using it
- **Tracking classification:** Reference dossier

## Technical profile

Uses AutoIT for wrapping (Malpedia). Written in C++, unlike the .NET RAT
tier, so it is not bound to the .NET runtime. Output files from its data
collection ("Static Discovering") carry names in dd-mm-yy_hh.mm.ss format
(ANY.RUN), a triage-friendly naming pattern.

## Capabilities and behavior

Per ANY.RUN: steals a wide range of data, performs privilege escalation
via a DLL-hijacking trick that has no foreseeable fix, giving a malicious
process administrative control, and supports remote camera control.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Structural
tell: the timestamped stolen-data file naming. Feed of record: abuse.ch
MalwareBazaar and ThreatFox for the win.ave_maria tag.

## Detection and analysis

Hunt the DLL-hijack privilege escalation and the AutoIT wrapper artifacts.
Alias care: vendor tags split between Ave Maria and WarzoneRAT; treat them
as one family per Malpedia unless evidence says otherwise.

## References

1. Malpedia, Ave Maria family page
2. ANY.RUN, WarZone RAT malware overview (2026-09-08)

## Last reviewed

2026-11-28
