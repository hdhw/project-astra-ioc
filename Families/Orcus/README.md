<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Orcus

> RAT advertised as a remote administration tool since early 2016,
> distinguishable by its plugin ecosystem. (Malpedia)

## Overview

- **Aliases:** Orcus RAT (Malpedia: win.orcus_rat)
- **Category:** RAT
- **Platform:** Windows
- **First known appearance:** Advertised as a RAT since early 2016 (Malpedia)
- **Tracking classification:** Reference dossier

## Technical profile

Marketed as a remote administration tool with the expected RAT feature set
"and probably more"; its command list was documented publicly by the
author. What separates Orcus from peers is its plugin system: custom
plugins developed by users, plus a repository of ready-made plugins, which
means deployed builds vary widely.

## Capabilities and behavior

Standard RAT functionality per the advertised feature set. Plugin-based
builds mean any specific capability claim needs the build's plugin list,
not the family name.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Live feed of
record: abuse.ch [ThreatFox](https://threatfox.abuse.ch/browse/malware/win.orcus_rat/),
which carries the win.orcus_rat tag.

## Detection and analysis

The plugin ecosystem is the detection story: watch for plugin DLL loads
alongside the core process. Builder output varies, so config extraction
over hash tracking.

## References

1. Malpedia, Orcus RAT family page
2. abuse.ch ThreatFox, win.orcus_rat IOC tag

## Last reviewed

2026-11-28
