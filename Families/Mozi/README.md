<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Mozi

> Peer-to-peer IoT botnet that outgrew the C2 model, then got switched
> off by its own signed kill switch in 2023. (360 Netlab, ESET, Odin)

## Overview

- **Aliases:** Mozi
- **Category:** IoT botnet, peer-to-peer
- **Platform:** Linux-based IoT devices (routers, DVRs, cameras)
- **First known appearance:** First sample captured September 3, 2019;
  documented by 360 Netlab December 2019, named after sample filenames
  such as Mozi.m and Mozi.a
- **Tracking classification:** Reference dossier

## Technical profile

A P2P botnet of infected IoT devices, mainly home routers, DVRs and
cameras, whose bots talk over a modified DHT protocol instead of a
central server (360 Netlab via Brandefense). It spreads by brute-forcing
weak telnet passwords and exploiting known vulnerabilities in devices
from vendors such as D-Link, Netgear and Huawei. 360 Netlab documented
reuse of Gafgyt code, including its attack code, and described Mozi as
a successor to the Hajime P2P botnet; Huntress adds derivation from IoT
malware families such as Mirai, Gafgyt and IoT Reaper.

## Capabilities and behavior

Infected devices can launch DDoS attacks, execute payloads and steal
information (Huntress). A signed kill switch disabled most of the botnet
in August and September 2023; ESET offered two hypotheses, the botnet's
creators or Chinese law enforcement compelling them, noting that
targeting India first and then China suggested a deliberate takedown
(Brandefense). Mozi labels still appear in threat feeds in 2026, but
Odin Research found no confirmed Mozi C2 in its 2026 data and counts
263 endpoints across 261 hosts as victims, the second-largest IoT
family after Mirai (353).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; note Odin's warning that
Mozi IP blocks on consumer networks mostly hurt the next customer,
since addresses are infected home routers on rotating lines.

## Detection and analysis

Defense pivots on the device: disable telnet, change default passwords,
firmware updates or replacement for end-of-life devices, no exposed
management interfaces, IoT on its own segment. See
[Mirai](../Mirai/) and [Gafgyt](../Gafgyt/) for the code lineage.

## References

1. 360 Netlab, "Mozi, Another Botnet Using DHT" (2019-12-23), via
   Brandefense Odin Research monograph (2026-11-21)
2. Huntress threat library, Mozi IoT Botnet
3. Brandefense, "Mozi Botnet: What It Is, How It Spread, How It Ended"
   (2026-11-21)

## Last reviewed

2026-11-28
