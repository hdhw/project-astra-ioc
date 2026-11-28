<p align="center"><img src="assets/logo.png" width="180" alt="project astra"></p>

# project-astra

An independent, defensive malware threat-intelligence catalog. Every
artifact here exists to help identify, track and defend against malware
families: hashes, domains, configuration details, behavioral notes and
cited vendor research. **No malware, no binaries, no working source, and no
buildable payloads are hosted in this repository.**

## Mission and scope

Project astra tracks commodity malware families, the builder-kit and
malware-as-a-service tier of the threat landscape: RATs, stealers and
grabbers, loaders, botnets, ransomware, and selected mobile, wiper and
espionage families. The project's value is a maintained catalog of who is
who, what each family does, and where live indicators come from, kept
honest by citations and dated observations.

## Research methodology

- **Static analysis only.** Samples are never executed; analysis is
  performed in isolated tooling on inert copies.
- **Citation discipline.** Every factual claim in a reference dossier cites
  its source. Primary sources (vendor research, MITRE ATT&CK, Malpedia,
  abuse.ch, CISA) are preferred over summaries. Where a fact could not be
  verified this pass, the dossier says "not verified" instead of filling
  the gap.
- **Dated infrastructure.** Live reads of C2 infrastructure are dated in
  the notes; tracker counts are labeled as snapshots.
- **No fabricated indicators.** Only hashes, domains, IPs and URLs shown by
  a cited source or produced by first-party static analysis appear here.

## Tracking classification

- **First-party:** DarkSideRAT and RATon. Dossiers built from samples
  project astra analyzed directly. Reference material never overwrites
  first-party analysis.
- **Reference:** all other families. Compiled from cited public sources,
  following the template in [CONTRIBUTING.md](CONTRIBUTING.md).

## Family catalog

The full index with links lives in [`Families/README.md`](Families/README.md);
counts below are produced by `tools/validate.js`.

### First-party tracking

| Family | Type | Dossier |
| --- | --- | --- |
| DarkSideRAT | RAT, first-party | [Families/DarkSideRAT/](Families/DarkSideRAT/) |
| RATon | RAT, first-party | [Families/RATon/](Families/RATon/) |

### Reference: RATs

| Family | Type | Dossier |
| --- | --- | --- |
| Adwind | Java RAT family, seven-plus rebrands | [Families/Adwind/](Families/Adwind/) |
| AsyncRAT | Open-source C# RAT | [Families/AsyncRAT/](Families/AsyncRAT/) |
| Belonard | Trojan that hijacked game-server lists and spread through proxies | [Belonard](Families/Belonard/README.md) |
| DarkComet | Classic commodity RAT, dev abandoned | [Families/DarkComet/](Families/DarkComet/) |
| DcRat | Commodity .NET RAT, builder kit | [Families/DcRat/](Families/DcRat/) |
| FlawedAmmyy | TA505 RAT built from leaked Ammyy Admin source code | [FlawedAmmyy](Families/FlawedAmmyy/README.md) |
| ImminentMonitor | Commodity RAT sold 2012-2019 until a takedown; cracked builds persist | [ImminentMonitor](Families/ImminentMonitor/README.md) |
| NanoCore | Cheap modular .NET RAT | [Families/NanoCore/](Families/NanoCore/) |
| NetSupport | Abused legitimate remote-support tool acting as a full remote-access trojan | [NetSupport](Families/NetSupport/README.md) |
| njRAT | Classic commodity .NET RAT | [Families/njRAT/](Families/njRAT/) |
| Orcus | Plugin-ecosystem RAT | [Families/Orcus/](Families/Orcus/) |
| QuasarRAT | Open-source C# RAT, MITRE S0262 | [Families/QuasarRAT/](Families/QuasarRAT/) |
| Remcos | Closed-source RAT sold as pro tool | [Families/Remcos/](Families/Remcos/) |
| VenomRAT | Quasar-based commodity RAT | [Families/VenomRAT/](Families/VenomRAT/) |
| WarzoneRAT | AutoIT-wrapped RAT/stealer, Ave Maria | [Families/WarzoneRAT/](Families/WarzoneRAT/) |
| XWorm | Modern commodity .NET RAT | [Families/XWorm/](Families/XWorm/) |

### Reference: Stealers, grabbers and keyloggers

| Family | Type | Dossier |
| --- | --- | --- |
| AgentTesla | .NET keylogger / stealer, MITRE S0331 | [Families/AgentTesla/](Families/AgentTesla/) |
| Atomic | Dominant macOS infostealer (AMOS), delivered via ClickFix and poisoned search | [Atomic](Families/Atomic/README.md) |
| AZORult | Credential/card stealer with loader role | [Families/AZORult/](Families/AZORult/) |
| Banshee | macOS MaaS stealer sold with full source code in October 2024 | [Banshee](Families/Banshee/README.md) |
| BlankGrabber | Open-source Python stealer | [Families/BlankGrabber/](Families/BlankGrabber/) |
| FormBook | Form-grabbing stealer, XLoader rebrand | [Families/FormBook/](Families/FormBook/) |
| Kpot | MaaS infostealer known as KPOT Stealer; rotating infrastructure | [Kpot](Families/Kpot/README.md) |
| Lumma | MaaS stealer | [Families/Lumma/](Families/Lumma/) |
| Lumma | C-language MaaS stealer disrupted in May 2025; TeslaBrowser user agent | [Lumma](Families/Lumma/README.md) |
| Mars | Oski successor stealing browser data, crypto wallets and 2FA plugins | [Mars](Families/Mars/README.md) |
| MetaStealer | RedLine-derived MaaS stealer with a Go-built macOS line aimed at businesses | [MetaStealer](Families/MetaStealer/README.md) |
| Pony | Assembly-written 2011 password stealer decrypting credentials from 110+ applications | [Pony](Families/Pony/README.md) |
| Raccoon | MaaS stealer, v1/v2 generations | [Families/Raccoon/](Families/Raccoon/) |
| RedLine | MaaS stealer, taken down 2024 | [Families/RedLine/](Families/RedLine/) |
| Rhadamanthys | C++ MaaS stealer | [Families/Rhadamanthys/](Families/Rhadamanthys/) |
| RisePro | PrivateLoader-delivered stealer | [Families/RisePro/](Families/RisePro/) |
| SnakeKeylogger | .NET keylogger and infostealer delivered by commodity loaders and crypters | [SnakeKeylogger](Families/SnakeKeylogger/README.md) |
| StealC | C++ MaaS stealer, disrupted June 2026 | [Families/StealC/](Families/StealC/) |
| Vidar | MaaS stealer | [Families/Vidar/](Families/Vidar/) |
| Vidar | Arkei-forked MaaS stealer that can also drop ransomware | [Vidar](Families/Vidar/README.md) |
| XLoader | Formbook rebrand that crossed to macOS; XLNG magic value | [XLoader](Families/XLoader/README.md) |

### Reference: Loaders and downloaders

| Family | Type | Dossier |
| --- | --- | --- |
| BumbleBee | ISO-delivered loader, Conti/TrickBot-linked | [Families/BumbleBee/](Families/BumbleBee/) |
| DarkGate | Delphi loader with HVNC that runs tradecraft through AutoIt scripts | [DarkGate](Families/DarkGate/README.md) |
| GuLoader | VB6/shellcode downloader, CloudEyE | [Families/GuLoader/](Families/GuLoader/) |
| Hancitor | Malspam macro loader (Chanitor) that fed Zloader for two years | [Hancitor](Families/Hancitor/README.md) |
| SmokeLoader | Modular backdoor, legit-site C2 cover | [Families/SmokeLoader/](Families/SmokeLoader/) |
| SmokeLoader | Download-and-execute backdoor from 2011 with its own module framework | [SmokeLoader](Families/SmokeLoader/README.md) |
| SocGholish | JavaScript loader posing as fake browser updates; initial access broker (TA569) | [SocGholish](Families/SocGholish/README.md) |
| SquirrelWaffle | Malspam Office-document loader delivering QakBot and Cobalt Strike | [SquirrelWaffle](Families/SquirrelWaffle/README.md) |
| SystemBC | SOCKS5 proxy and loader servicing ransomware intrusions since 2019 | [SystemBC](Families/SystemBC/README.md) |

### Reference: File infectors and viruses

| Family | Type | Dossier |
|---|---|---|
| Neshta | 2005 Belarusian file infector written in Delphi | [Neshta](Families/Neshta/README.md) |

### Reference: Cryptominers and worms

| Family | Type | Dossier |
|---|---|---|
| Kinsing | Go-written cryptomining worm targeting Linux and containers since 2020 | [Kinsing](Families/Kinsing/README.md) |

### Reference: Botnets

| Family | Type | Dossier |
| --- | --- | --- |
| Andromeda | Gamarue, MaaS distribution platform | [Families/Andromeda/](Families/Andromeda/) |
| Emotet | Banking trojan turned IaaS botnet/loader | [Families/Emotet/](Families/Emotet/) |
| Gafgyt | Linux/IoT DDoS botnet, Bashlite | [Families/Gafgyt/](Families/Gafgyt/) |
| Mirai | Foundational IoT botnet, 2016 | [Families/Mirai/](Families/Mirai/) |
| Mozi | Peer-to-peer IoT botnet over modified DHT; disabled by a signed kill switch in 2023 | [Mozi](Families/Mozi/README.md) |
| Necurs | Rootkit-backed spam platform from 2012 | [Families/Necurs/](Families/Necurs/) |
| Tofsee | Multi-tool botnet (Gheg): spam, credential theft, DDoS, mining | [Tofsee](Families/Tofsee/README.md) |

### Reference: Ransomware

| Family | Type | Dossier |
| --- | --- | --- |
| Akira | Active RaaS since 2023, VPN entry point | [Families/Akira/](Families/Akira/) |
| ALPHV | Rust RaaS, Windows/Linux/ESXi/NAS | [Families/ALPHV/](Families/ALPHV/) |
| Cerber | 2016 RaaS giant with millions of infections at $500-$1,000 ransoms | [Cerber](Families/Cerber/README.md) |
| Chaos | Public builder, cracked by Truesec | [Families/Chaos/](Families/Chaos/) |
| Cl0p | Data-theft extortion behind the 2023 MOVEit zero-day blitz | [Cl0p](Families/Cl0p/README.md) |
| Conti | Wizard Spider RaaS, dissolved after 2022 leak | [Families/Conti/](Families/Conti/) |
| CryptoLocker | The 2013 template-setter, spread via the GameOver ZeuS botnet | [CryptoLocker](Families/CryptoLocker/README.md) |
| CryptoWall | 2013-2014 distribution leader per Dell SecureWorks CTU | [CryptoWall](Families/CryptoWall/README.md) |
| DarkSide | RaaS crew behind the 2021 Colonial Pipeline attack | [DarkSide](Families/DarkSide/README.md) |
| Dharma | RDP-delivered CrySIS line | [Families/Dharma/](Families/Dharma/) |
| Egregor | Sekhmet-code ransomware that absorbed the Maze operation in 2020 | [Egregor](Families/Egregor/README.md) |
| GandCrab | Loud 2018-2019 RaaS whose developers rebranded as REvil | [GandCrab](Families/GandCrab/README.md) |
| Hive | RaaS operation seized by the FBI in January 2023 after 1,300+ victims | [Hive](Families/Hive/README.md) |
| LockBit | Major RaaS operation | [Families/LockBit/](Families/LockBit/) |
| Locky | High-volume 2016-2017 ransomware; .locky and .lukitus extensions | [Locky](Families/Locky/README.md) |
| Maze | 2019-2020 double-extortion pioneer, retired November 2020 | [Maze](Families/Maze/README.md) |
| MedusaLocker | RDP-first RaaS family, affiliates keep 55-60 percent of ransoms | [MedusaLocker](Families/MedusaLocker/README.md) |
| NetWalker | RaaS born as Mailto; leak site seized in early 2021 | [NetWalker](Families/NetWalker/README.md) |
| Petya | NotPetya outbreak June 2017: ransomware in name, wiper in effect | [Petya](Families/Petya/README.md) |
| Phobos | RDP-delivered Dharma-lineage ransomware | [Families/Phobos/](Families/Phobos/) |
| Phobos | Ransomware delivered via hacked RDP; 8Base uses a customized build | [Phobos](Families/Phobos/README.md) |
| REvil | Windows + ESXi ransomware, config-documented | [Families/REvil/](Families/REvil/) |
| Ryuk | Big-game ransomware of Wizard Spider | [Families/Ryuk/](Families/Ryuk/) |
| STOP-Djvu | Wide-reach consumer ransomware | [Families/STOP-Djvu/](Families/STOP-Djvu/) |
| StopDjvu | Consumer ransomware behind cracked-software downloads since 2018 | [StopDjvu](Families/StopDjvu/README.md) |
| WannaCry | 2017 EternalBlue ransomware worm | [Families/WannaCry/](Families/WannaCry/) |
| WastedLocker | Evil Corp high-value ransomware, demands above $10 million | [WastedLocker](Families/WastedLocker/README.md) |

### Reference: Mobile

| Family | Type | Dossier |
| --- | --- | --- |
| Anatsa | Android banking trojan (aka TeaBot) dropped by decoy Google Play apps | [Anatsa](Families/Anatsa/README.md) |
| FluBot | Self-spreading Android banking malware spread by parcel smishing; infrastructure taken down 2022 | [FluBot](Families/FluBot/README.md) |
| Joker | Android subscription-fraud family constantly re-coded to slip past Play vetting | [Joker](Families/Joker/README.md) |
| Predator | Commercial spyware from Intellexa delivered through five zero-days | [Predator](Families/Predator/README.md) |
| SpyNote | Android RAT, Accessibility abuse | [Families/SpyNote/](Families/SpyNote/) |
| Triada | System-level Android trojan pre-installed in budget-phone firmware | [Triada](Families/Triada/README.md) |

### Reference: Banking malware

| Family | Type | Dossier |
| --- | --- | --- |
| Danabot | Banking trojan disrupted by the DOJ in May 2025; operators named | [Danabot](Families/Danabot/README.md) |
| Dridex | Evil Corp banking botnet delivered through Word macros | [Dridex](Families/Dridex/README.md) |
| Gozi | Gozi/ISFB/Ursnif banking dynasty, born from a 2010 source leak | [Gozi](Families/Gozi/README.md) |
| IcedID | Banking trojan turned loader | [Families/IcedID/](Families/IcedID/) |
| QakBot | Banking trojan turned ransomware loader, MITRE S0650 | [Families/QakBot/](Families/QakBot/) |
| TrickBot | Dyre-derived modular banking trojan | [Families/TrickBot/](Families/TrickBot/) |
| Zeus | Landmark banking trojan, 2011 source leak | [Families/Zeus/](Families/Zeus/) |
| Zloader | Zeus-line loader turned banking trojan, revived by the 2019 malspam surge | [Zloader](Families/Zloader/README.md) |

### Reference: Wipers

| Family | Type | Dossier |
| --- | --- | --- |
| HermeticWiper | Ukraine 2022 driver-abuse wiper | [Families/HermeticWiper/](Families/HermeticWiper/) |
| WhisperGate | Ukraine 2022 3-stage MBR wiper | [Families/WhisperGate/](Families/WhisperGate/) |

### Reference: Espionage and APT

| Family | Type | Dossier |
| --- | --- | --- |
| Gh0stRAT | Leaked-source RAT with espionage history | [Families/Gh0stRAT/](Families/Gh0stRAT/) |
| PlugX | Shared espionage backdoor toolkit | [Families/PlugX/](Families/PlugX/) |
| ShadowPad | Modular backdoor since 2015, surfaced via a 2017 supply-chain compromise | [ShadowPad](Families/ShadowPad/README.md) |
| Winnti | Backdoor behind the Winnti Group, first documented in gaming companies in 2011 | [Winnti](Families/Winnti/README.md) |

## IOC documentation policy

Indicators are published only when a cited public source or first-party
static analysis establishes them; nothing is invented or reconstructed.
Each dossier names the live feed of record for the family (usually the
abuse.ch MalwareBazaar/ThreatFox tag) rather than duplicating rotating
lists. Historical infrastructure is published only with its date.

## Source verification standards

Aliases, capability claims, and events are attributed to their sources in
each dossier's References section. Vendor assessments are labeled as
vendor claims. Variants and rebrands are documented as aliases of one
family unless the evidence supports a distinct codebase, and that evidence
is stated.

## Defensive-use statement and disclaimer

This repository is for defensive security work: identification, static
analysis, detection engineering and incident response reference. It must
not be used to build, deploy or operate malware. Intelligence is provided
as-is, without warranty; verify indicators against live feeds before
acting on them.

## Contributions

See [CONTRIBUTING.md](CONTRIBUTING.md) for the dossier template, citation
rules and the validation step. Security notes: [SECURITY.md](SECURITY.md).

## Last updated

2026-11-28 (batches 2-3: banking, wipers, espionage, 6 more stealers/RATs)


