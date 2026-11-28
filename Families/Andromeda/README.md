# Andromeda

> Modular Windows bot family first observed 2011, a decade-long
> malware-as-a-service and distribution platform. (Malpedia, family
> trackers)

## Overview

- **Aliases:** Gamarue, Wauchos, B106-Gamarue, B67-SS-Gamarue, b66
  (Malpedia: win.andromeda)
- **Category:** Botnet / downloader, MaaS
- **Platform:** Windows
- **First known appearance:** First observed 2011
- **Tracking classification:** Reference dossier

## Technical profile

A modular Windows bot malware family that operated for years as a criminal
malware-as-a-service and botnet platform, steadily adding stronger
evasion, persistence and command-and-control features. Its prevalence,
modularity and distribution-platform role made it one of the more
significant commodity botnets of its era.

## Capabilities and behavior

Distribution platform for other malware: documented downstream use
includes CodeFork leveraging Andromeda to distribute a miner module to
existing botnets, and early-2013-era groups (the future Carbanak/Anunak
operators) subscribing to MaaS offerings such as Andromeda and Pony.
Malpedia lists Operation C-Major among associated actor activity. See
[Pony](../Pony/) if present in this catalog for the parallel credential
dump tier.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and URLhaus for the win.andromeda /
gamarue tags.

## Detection and analysis

A takedown-era landmark (the family is historical); its study value is
the MaaS distribution model every later botnet copied. When triaging old
samples, expect alias confusion: Gamarue, Andromeda and Wauchos label the
same lineage across vendors.

## References

1. Malpedia, Andromeda family page
2. Derp malware profile, Andromeda / Gamarue (with 7-day C2 tracker)

## Last reviewed

2026-11-28
