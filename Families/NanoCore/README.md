<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# NanoCore

> .NET remote access trojan sold cheaply and used by criminals and, per
> Malpedia, nation-state actors alike. (Malpedia, ANY.RUN)

## Overview

- **Aliases:** Nanocore (Malpedia: win.nanocore)
- **Category:** RAT
- **Platform:** Windows, .NET
- **First known appearance:** 2013 in the wild (ANY.RUN)
- **Development status:** Original author arrested by the FBI (Taylor
  Huddleston, per ANY.RUN); leaked and cracked builds circulate
- **Tracking classification:** Reference dossier

## Technical profile

.NET framework. Sold for $25 from its "official" website with 24/7 support
and all plugins included; cracked versions leaked repeatedly on hacking
forums, making it one of the most accessible RATs of its generation.
Modular: functionality extends through plugins.

## Capabilities and behavior

Per Malpedia: credential theft and camera spying. Broadly used by criminal
actors and by nation-state threat actors, which is unusual for this price
tier and worth remembering when a low-effort RAT shows up in a serious
incident.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Live feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.nanocore tag.

## Detection and analysis

Plugin architecture means builds differ widely; classify on core behavior
and configuration rather than exact strings. The cracked-build ecosystem
makes hash-only tracking unreliable.

## References

1. Malpedia, Nanocore RAT family page
2. ANY.RUN, NanoCore RAT overview (2026-10-05)

## Last reviewed

2026-11-28
