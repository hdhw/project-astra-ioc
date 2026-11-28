# Families

Index of malware families tracked by **project astra**.

Two kinds of folder live here:

- **First-party dossiers** (DarkSideRAT, RATon): built from samples we
  analyzed ourselves; first-party hashes and configs from static analysis;
  live C2 reads dated.
- **Reference dossiers** (everything else): compiled from public sources
  (Malpedia, abuse.ch, MITRE, vendor reports), each fact cited to its
  source, unverified items marked as such. Trackers' live infra reads are
  dated snapshots.

Run `node tools/validate.js` after adding a dossier; it checks structure,
index links and counts.

## Index

### First-party

| Family | Type | Dossier |
| --- | --- | --- |
| DarkSideRAT | RAT, first-party | [DarkSideRAT/](DarkSideRAT/) |
| RATon | RAT, first-party | [RATon/](RATon/) |

### Reference: RATs

| Family | Type | Dossier |
| --- | --- | --- |
| Adwind | Java RAT family, seven-plus rebrands | [Adwind/](Adwind/) |
| AsyncRAT | Open-source C# RAT | [AsyncRAT/](AsyncRAT/) |
| DarkComet | Classic commodity RAT, dev abandoned | [DarkComet/](DarkComet/) |
| DcRat | Commodity .NET RAT, builder kit | [DcRat/](DcRat/) |
| NanoCore | Cheap modular .NET RAT, $25 tier | [NanoCore/](NanoCore/) |
| njRAT | Classic commodity .NET RAT | [njRAT/](njRAT/) |
| Orcus | Plugin-ecosystem RAT since 2016 | [Orcus/](Orcus/) |
| QuasarRAT | Open-source C# RAT, MITRE S0262 | [QuasarRAT/](QuasarRAT/) |
| Remcos | Closed-source RAT sold as pro tool | [Remcos/](Remcos/) |
| VenomRAT | Quasar-based commodity RAT | [VenomRAT/](VenomRAT/) |
| XWorm | Modern commodity .NET RAT | [XWorm/](XWorm/) |
| WarzoneRAT | AutoIT-wrapped RAT/stealer, Ave Maria | [WarzoneRAT/](WarzoneRAT/) |

### Reference: Stealers, grabbers and keyloggers

| Family | Type | Dossier |
| --- | --- | --- |
| AgentTesla | .NET keylogger / stealer, MITRE S0331 | [AgentTesla/](AgentTesla/) |
| BlankGrabber | Open-source Python stealer, webhook exfil | [BlankGrabber/](BlankGrabber/) |
| FormBook | Form-grabbing stealer, XLoader rebrand | [FormBook/](FormBook/) |
| Lumma | MaaS stealer, taken down and back | [Lumma/](Lumma/) |
| RedLine | MaaS stealer, taken down 2024 | [RedLine/](RedLine/) |
| Rhadamanthys | C++ MaaS stealer, layered loader | [Rhadamanthys/](Rhadamanthys/) |
| StealC | C++ MaaS stealer, disrupted June 2026 | [StealC/](StealC/) |
| Vidar | MaaS stealer, resurgence under Vidar 2.0 | [Vidar/](Vidar/) |
| Raccoon | MaaS stealer, v1/v2 generations | [Raccoon/](Raccoon/) |
| RisePro | PrivateLoader-delivered stealer | [RisePro/](RisePro/) |
| AZORult | Credential/card stealer with loader role | [AZORult/](AZORult/) |

### Reference: Loaders

| Family | Type | Dossier |
| --- | --- | --- |
| SmokeLoader | Modular backdoor, legit-site C2 cover | [SmokeLoader/](SmokeLoader/) |
| GuLoader | VB6/shellcode downloader, CloudEyE | [GuLoader/](GuLoader/) |
| BumbleBee | ISO-delivered loader, Conti/TrickBot-linked | [BumbleBee/](BumbleBee/) |

### Reference: Botnets

| Family | Type | Dossier |
| --- | --- | --- |
| Emotet | Banking trojan turned IaaS botnet/loader | [Emotet/](Emotet/) |
| Necurs | Rootkit-backed spam platform from 2012 | [Necurs/](Necurs/) |
| Andromeda | Gamarue, MaaS distribution platform | [Andromeda/](Andromeda/) |
| Gafgyt | Linux/IoT DDoS botnet, Bashlite | [Gafgyt/](Gafgyt/) |
| Mirai | Foundational IoT botnet, 2016 | [Mirai/](Mirai/) |

### Reference: Ransomware

| Family | Type | Dossier |
| --- | --- | --- |
| Chaos | Public builder, cracked by Truesec | [Chaos/](Chaos/) |
| Dharma | RDP-delivered CrySIS line, Phobos ancestor | [Dharma/](Dharma/) |
| LockBit | Major RaaS operation | [LockBit/](LockBit/) |
| Phobos | RDP-delivered Dharma-lineage ransomware | [Phobos/](Phobos/) |
| STOP-Djvu | Wide-reach consumer ransomware | [STOP-Djvu/](STOP-Djvu/) |
| REvil | Windows + ESXi ransomware, config-documented | [REvil/](REvil/) |
| Ryuk | Big-game ransomware of Wizard Spider | [Ryuk/](Ryuk/) |
| WannaCry | 2017 EternalBlue ransomware worm | [WannaCry/](WannaCry/) |
| ALPHV | Rust RaaS, Windows/Linux/ESXi/NAS | [ALPHV/](ALPHV/) |
| Akira | Active RaaS since 2023, VPN entry point | [Akira/](Akira/) |
| Conti | Wizard Spider RaaS, dissolved after 2022 leak | [Conti/](Conti/) |

### Reference: Mobile

| Family | Type | Dossier |
| --- | --- | --- |
| SpyNote | Android RAT, Accessibility-service abuse | [SpyNote/](SpyNote/) |
### Reference: Banking malware

| Family | Type | Dossier |
| --- | --- | --- |
| Zeus | Landmark banking trojan, 2011 source leak | [Zeus/](Zeus/) |
| TrickBot | Dyre-derived modular banking trojan | [TrickBot/](TrickBot/) |
| QakBot | Banking trojan turned ransomware loader | [QakBot/](QakBot/) |
| IcedID | Banking trojan turned loader | [IcedID/](IcedID/) |
### Reference: Wipers

| Family | Type | Dossier |
| --- | --- | --- |
| HermeticWiper | Ukraine 2022 driver-abuse wiper | [HermeticWiper/](HermeticWiper/) |
| WhisperGate | Ukraine 2022 3-stage MBR wiper | [WhisperGate/](WhisperGate/) |
### Reference: Espionage and APT

| Family | Type | Dossier |
| --- | --- | --- |
| Gh0stRAT | Leaked-source RAT with espionage history | [Gh0stRAT/](Gh0stRAT/) |
| PlugX | Shared espionage backdoor toolkit | [PlugX/](PlugX/) |

