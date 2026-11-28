# Families

Index of malware families tracked by **project astra**.

Two kinds of folder live here:

- **First-party dossiers** (DarkSideRAT, RATon): built from samples we
  analyzed ourselves, first-party samples, hashes and configs from static
  analysis, live C2 reads dated.
- **Reference dossiers** (everything else): compiled from public sources
  (Malpedia, abuse.ch, vendor reports), each fact cited to its source.
  Trackers' live infra reads are dated snapshots; attribution notes state
  the evidence level.

## Index

### First-party

| Family | Type | Dossier |
| --- | --- | --- |
| DarkSideRAT | RAT, first-party | [DarkSideRAT/](DarkSideRAT/) |
| RATon | RAT, first-party | [RATon/](RATon/) |

### Reference: RATs

| Family | Type | Dossier |
| --- | --- | --- |
| AsyncRAT | Open-source C# RAT | [AsyncRAT/](AsyncRAT/) |
| DarkComet | Classic commodity RAT, dev abandoned | [DarkComet/](DarkComet/) |
| DcRat | Commodity .NET RAT, builder kit | [DcRat/](DcRat/) |
| njRAT | Classic commodity .NET RAT | [njRAT/](njRAT/) |
| QuasarRAT | Open-source C# RAT, MITRE S0262 | [QuasarRAT/](QuasarRAT/) |
| RATon | RAT, first-party dossier above | (first-party) |
| Remcos | Closed-source RAT sold as pro tool | [Remcos/](Remcos/) |
| VenomRAT | Quasar-based commodity RAT | [VenomRAT/](VenomRAT/) |
| XWorm | Modern commodity .NET RAT | [XWorm/](XWorm/) |

### Reference: Stealers and grabbers

| Family | Type | Dossier |
| --- | --- | --- |
| BlankGrabber | Open-source Python stealer, webhook exfil | [BlankGrabber/](BlankGrabber/) |
| Lumma | MaaS stealer, taken down and back | [Lumma/](Lumma/) |
| RedLine | MaaS stealer, taken down 2024 | [RedLine/](RedLine/) |
| Rhadamanthys | C++ MaaS stealer, layered loader | [Rhadamanthys/](Rhadamanthys/) |
| StealC | C++ MaaS stealer, disrupted June 2026 | [StealC/](StealC/) |
| Vidar | MaaS stealer, resurgence under Vidar 2.0 | [Vidar/](Vidar/) |

### Reference: Ransomware

| Family | Type | Dossier |
| --- | --- | --- |
| Chaos | Public builder, cracked by Truesec | [Chaos/](Chaos/) |
| LockBit | Major RaaS operation | [LockBit/](LockBit/) |
| Phobos | RDP-delivered Dharma-lineage ransomware | [Phobos/](Phobos/) |
| STOP-Djvu | Wide-reach consumer ransomware | [STOP-Djvu/](STOP-Djvu/) |
