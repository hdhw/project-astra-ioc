<p align="center"><img src="../assets/logo.png" width="180" alt="project astra"></p>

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
| Belonard | Trojan that hijacked game-server lists and spread through proxies | [Belonard](Belonard/README.md) |
| DarkComet | Classic commodity RAT, dev abandoned | [DarkComet/](DarkComet/) |
| DcRat | Commodity .NET RAT, builder kit | [DcRat/](DcRat/) |
| FlawedAmmyy | TA505 RAT built from leaked Ammyy Admin source code | [FlawedAmmyy](FlawedAmmyy/README.md) |
| ImminentMonitor | Commodity RAT sold 2012-2019 until a takedown; cracked builds persist | [ImminentMonitor](ImminentMonitor/README.md) |
| NanoCore | Cheap modular .NET RAT, $25 tier | [NanoCore/](NanoCore/) |
| NetSupport | Abused legitimate remote-support tool acting as a full remote-access trojan | [NetSupport](NetSupport/README.md) |
| njRAT | Classic commodity .NET RAT | [njRAT/](njRAT/) |
| Orcus | Plugin-ecosystem RAT since 2016 | [Orcus/](Orcus/) |
| QuasarRAT | Open-source C# RAT, MITRE S0262 | [QuasarRAT/](QuasarRAT/) |
| Remcos | Closed-source RAT sold as pro tool | [Remcos/](Remcos/) |
| VenomRAT | Quasar-based commodity RAT | [VenomRAT/](VenomRAT/) |
| WarzoneRAT | AutoIT-wrapped RAT/stealer, Ave Maria | [WarzoneRAT/](WarzoneRAT/) |
| XWorm | Modern commodity .NET RAT | [XWorm/](XWorm/) |

### Reference: Stealers, grabbers and keyloggers

| Family | Type | Dossier |
| --- | --- | --- |
| AgentTesla | .NET keylogger / stealer, MITRE S0331 | [AgentTesla/](AgentTesla/) |
| Atomic | Dominant macOS infostealer (AMOS), delivered via ClickFix and poisoned search | [Atomic](Atomic/README.md) |
| AZORult | Credential/card stealer with loader role | [AZORult/](AZORult/) |
| Banshee | macOS MaaS stealer sold with full source code in October 2024 | [Banshee](Banshee/README.md) |
| BlankGrabber | Open-source Python stealer, webhook exfil | [BlankGrabber/](BlankGrabber/) |
| FormBook | Form-grabbing stealer, XLoader rebrand | [FormBook/](FormBook/) |
| Kpot | MaaS infostealer known as KPOT Stealer; rotating infrastructure | [Kpot](Kpot/README.md) |
| Lumma | MaaS stealer, taken down and back | [Lumma/](Lumma/) |
| Lumma | C-language MaaS stealer disrupted in May 2025; TeslaBrowser user agent | [Lumma](Lumma/README.md) |
| Mars | Oski successor stealing browser data, crypto wallets and 2FA plugins | [Mars](Mars/README.md) |
| MetaStealer | RedLine-derived MaaS stealer with a Go-built macOS line aimed at businesses | [MetaStealer](MetaStealer/README.md) |
| Pony | Assembly-written 2011 password stealer decrypting credentials from 110+ applications | [Pony](Pony/README.md) |
| Raccoon | MaaS stealer, v1/v2 generations | [Raccoon/](Raccoon/) |
| RedLine | MaaS stealer, taken down 2024 | [RedLine/](RedLine/) |
| Rhadamanthys | C++ MaaS stealer, layered loader | [Rhadamanthys/](Rhadamanthys/) |
| RisePro | PrivateLoader-delivered stealer | [RisePro/](RisePro/) |
| SnakeKeylogger | .NET keylogger and infostealer delivered by commodity loaders and crypters | [SnakeKeylogger](SnakeKeylogger/README.md) |
| StealC | C++ MaaS stealer, disrupted June 2026 | [StealC/](StealC/) |
| Vidar | MaaS stealer, resurgence under Vidar 2.0 | [Vidar/](Vidar/) |
| Vidar | Arkei-forked MaaS stealer that can also drop ransomware | [Vidar](Vidar/README.md) |
| XLoader | Formbook rebrand that crossed to macOS; XLNG magic value | [XLoader](XLoader/README.md) |

### Reference: Loaders

| Family | Type | Dossier |
| --- | --- | --- |
| BumbleBee | ISO-delivered loader, Conti/TrickBot-linked | [BumbleBee/](BumbleBee/) |
| DarkGate | Delphi loader with HVNC that runs tradecraft through AutoIt scripts | [DarkGate](DarkGate/README.md) |
| GuLoader | VB6/shellcode downloader, CloudEyE | [GuLoader/](GuLoader/) |
| Hancitor | Malspam macro loader (Chanitor) that fed Zloader for two years | [Hancitor](Hancitor/README.md) |
| SmokeLoader | Modular backdoor, legit-site C2 cover | [SmokeLoader/](SmokeLoader/) |
| SmokeLoader | Download-and-execute backdoor from 2011 with its own module framework | [SmokeLoader](SmokeLoader/README.md) |
| SocGholish | JavaScript loader posing as fake browser updates; initial access broker (TA569) | [SocGholish](SocGholish/README.md) |
| SquirrelWaffle | Malspam Office-document loader delivering QakBot and Cobalt Strike | [SquirrelWaffle](SquirrelWaffle/README.md) |
| SystemBC | SOCKS5 proxy and loader servicing ransomware intrusions since 2019 | [SystemBC](SystemBC/README.md) |

### Reference: File infectors and viruses

| Family | Type | Dossier |
|---|---|---|
| Neshta | 2005 Belarusian file infector written in Delphi | [Neshta](Neshta/README.md) |

### Reference: Cryptominers and worms

| Family | Type | Dossier |
|---|---|---|
| Kinsing | Go-written cryptomining worm targeting Linux and containers since 2020 | [Kinsing](Kinsing/README.md) |

### Reference: Botnets

| Family | Type | Dossier |
| --- | --- | --- |
| Andromeda | Gamarue, MaaS distribution platform | [Andromeda/](Andromeda/) |
| Emotet | Banking trojan turned IaaS botnet/loader | [Emotet/](Emotet/) |
| Gafgyt | Linux/IoT DDoS botnet, Bashlite | [Gafgyt/](Gafgyt/) |
| Mirai | Foundational IoT botnet, 2016 | [Mirai/](Mirai/) |
| Mozi | Peer-to-peer IoT botnet over modified DHT; disabled by a signed kill switch in 2023 | [Mozi](Mozi/README.md) |
| Necurs | Rootkit-backed spam platform from 2012 | [Necurs/](Necurs/) |
| Tofsee | Multi-tool botnet (Gheg): spam, credential theft, DDoS, mining | [Tofsee](Tofsee/README.md) |

### Reference: Ransomware

| Family | Type | Dossier |
| --- | --- | --- |
| Akira | Active RaaS since 2023, VPN entry point | [Akira/](Akira/) |
| ALPHV | Rust RaaS, Windows/Linux/ESXi/NAS | [ALPHV/](ALPHV/) |
| Cerber | 2016 RaaS giant with millions of infections at $500-$1,000 ransoms | [Cerber](Cerber/README.md) |
| Chaos | Public builder, cracked by Truesec | [Chaos/](Chaos/) |
| Cl0p | Data-theft extortion behind the 2023 MOVEit zero-day blitz | [Cl0p](Cl0p/README.md) |
| Conti | Wizard Spider RaaS, dissolved after 2022 leak | [Conti/](Conti/) |
| CryptoLocker | The 2013 template-setter, spread via the GameOver ZeuS botnet | [CryptoLocker](CryptoLocker/README.md) |
| CryptoWall | 2013-2014 distribution leader per Dell SecureWorks CTU | [CryptoWall](CryptoWall/README.md) |
| DarkSide | RaaS crew behind the 2021 Colonial Pipeline attack | [DarkSide](DarkSide/README.md) |
| Dharma | RDP-delivered CrySIS line, Phobos ancestor | [Dharma/](Dharma/) |
| Egregor | Sekhmet-code ransomware that absorbed the Maze operation in 2020 | [Egregor](Egregor/README.md) |
| GandCrab | Loud 2018-2019 RaaS whose developers rebranded as REvil | [GandCrab](GandCrab/README.md) |
| Hive | RaaS operation seized by the FBI in January 2023 after 1,300+ victims | [Hive](Hive/README.md) |
| LockBit | Major RaaS operation | [LockBit/](LockBit/) |
| Locky | High-volume 2016-2017 ransomware; .locky and .lukitus extensions | [Locky](Locky/README.md) |
| Maze | 2019-2020 double-extortion pioneer, retired November 2020 | [Maze](Maze/README.md) |
| MedusaLocker | RDP-first RaaS family, affiliates keep 55-60 percent of ransoms | [MedusaLocker](MedusaLocker/README.md) |
| NetWalker | RaaS born as Mailto; leak site seized in early 2021 | [NetWalker](NetWalker/README.md) |
| Petya | NotPetya outbreak June 2017: ransomware in name, wiper in effect | [Petya](Petya/README.md) |
| Phobos | RDP-delivered Dharma-lineage ransomware | [Phobos/](Phobos/) |
| Phobos | Ransomware delivered via hacked RDP; 8Base uses a customized build | [Phobos](Phobos/README.md) |
| REvil | Windows + ESXi ransomware, config-documented | [REvil/](REvil/) |
| Ryuk | Big-game ransomware of Wizard Spider | [Ryuk/](Ryuk/) |
| STOP-Djvu | Wide-reach consumer ransomware | [STOP-Djvu/](STOP-Djvu/) |
| StopDjvu | Consumer ransomware behind cracked-software downloads since 2018 | [StopDjvu](StopDjvu/README.md) |
| WannaCry | 2017 EternalBlue ransomware worm | [WannaCry/](WannaCry/) |
| WastedLocker | Evil Corp high-value ransomware, demands above $10 million | [WastedLocker](WastedLocker/README.md) |

### Reference: Mobile

| Family | Type | Dossier |
| --- | --- | --- |
| Anatsa | Android banking trojan (aka TeaBot) dropped by decoy Google Play apps | [Anatsa](Anatsa/README.md) |
| FluBot | Self-spreading Android banking malware spread by parcel smishing; infrastructure taken down 2022 | [FluBot](FluBot/README.md) |
| Joker | Android subscription-fraud family constantly re-coded to slip past Play vetting | [Joker](Joker/README.md) |
| Predator | Commercial spyware from Intellexa delivered through five zero-days | [Predator](Predator/README.md) |
| SpyNote | Android RAT, Accessibility-service abuse | [SpyNote/](SpyNote/) |
| Triada | System-level Android trojan pre-installed in budget-phone firmware | [Triada](Triada/README.md) |
### Reference: Banking malware

| Family | Type | Dossier |
| --- | --- | --- |
| Danabot | Banking trojan disrupted by the DOJ in May 2025; operators named | [Danabot](Danabot/README.md) |
| Dridex | Evil Corp banking botnet delivered through Word macros | [Dridex](Dridex/README.md) |
| Gozi | Gozi/ISFB/Ursnif banking dynasty, born from a 2010 source leak | [Gozi](Gozi/README.md) |
| IcedID | Banking trojan turned loader | [IcedID/](IcedID/) |
| QakBot | Banking trojan turned ransomware loader | [QakBot/](QakBot/) |
| TrickBot | Dyre-derived modular banking trojan | [TrickBot/](TrickBot/) |
| Zeus | Landmark banking trojan, 2011 source leak | [Zeus/](Zeus/) |
| Zloader | Zeus-line loader turned banking trojan, revived by the 2019 malspam surge | [Zloader](Zloader/README.md) |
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
| ShadowPad | Modular backdoor since 2015, surfaced via a 2017 supply-chain compromise | [ShadowPad](ShadowPad/README.md) |
| Winnti | Backdoor behind the Winnti Group, first documented in gaming companies in 2011 | [Winnti](Winnti/README.md) |

