<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Neshta

> A 2005 Belarusian file infector, written in Delphi, still turning up
> in detections. (Malpedia)

## Overview

- **Aliases:** Neshta (Malpedia: win.neshta)
- **Category:** File infector virus
- **Platform:** Windows
- **First known appearance:** 2005
- **Tracking classification:** Reference dossier

## Technical profile

A file infector virus written in Delphi; the name comes from the
Belarusian word "nesta", meaning "something" (Malpedia).

## Capabilities and behavior

Classic file-infection behavior: infected host binaries carry the
virus forward. The Malpedia entry is the limit of what the sources
reviewed this pass state.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.neshta tag.

## Detection and analysis

File infectors are a triage trap: cleaning the payload without
restoring infected hosts leaves broken binaries. See
[SocGholish](../SocGholish/) and the root README's methodology note on
scope for why legacy families still get dossiers here.

## References

1. Malpedia, Neshta family page

## Last reviewed

2026-11-28
