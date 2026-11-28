<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# WhisperGate

> Three-stage MBR wiper deployed against Ukrainian organizations in
> January 2022, weeks before the invasion. (Microsoft, Recorded Future)

## Overview

- **Aliases:** WhisperGate (Malpedia: win.whispergate)
- **Category:** Wiper
- **Platform:** Windows
- **First known appearance:** Reported by Microsoft January 15, 2022;
  activity seen from January 13, 2022
- **Attribution note:** Microsoft tracked the actor as DEV-0586, a
  temporary designation pending named attribution
- **Tracking classification:** Reference dossier

## Technical profile

Per Microsoft's technical overview via Recorded Future: a 3-stage master
boot record wiper designed to destroy the victim's MBR and corrupt files
on attached storage devices.

## Capabilities and behavior

Destruction of boot records and file corruption across attached storage.
Targets spanned multiple industries in Ukraine: government, non-profit and
information technology organizations. Not observed in use outside Ukraine,
suggesting it was developed specifically for this operation.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar, win.whispergate tag.

## Detection and analysis

Staged delivery means early-stage detection matters: catching the first
stage before the MBR write is the only prevention that saves data. Treat
any Ukrainian-conflict-era wiper IOC as operationally dated; the enduring
lesson is the staged-wiper pattern, not the specific hashes.

## References

1. Recorded Future, WhisperGate malware corrupts computers in Ukraine (2022-01-28, on Microsoft's report)
2. Malpedia, WhisperGate family page

## Last reviewed

2026-11-28
