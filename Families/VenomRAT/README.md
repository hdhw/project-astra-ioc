<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# VenomRAT

Defensive reference for the VenomRAT family from **project astra**.
Compiled 2026-11-28 from cited public sources. Static analysis only; no
binaries are hosted here.

## At a glance

| | |
| --- | --- |
| Type | Commodity Windows RAT, .NET, built on the open-source Quasar RAT codebase |
| Malpedia | [win.venom](https://malpedia.caad.fkie.fraunhofer.de/details/win.venom) |
| Status | Active since 2020; disrupted November 2025, activity continues |

## What it is

A Quasar RAT fork turned commodity MaaS-tier RAT. Around since 2020, first
seen in Proofpoint data in 2022, and used most heavily by TA558, an actor
tracked since 2018 that targets Portuguese- and Spanish-speaking victims,
mostly in Latin America (hospitality, finance, manufacturing, industrial and
government sectors), with additional targeting in Western Europe and North
America. TA2541, an aviation-impersonation actor, has also used it, and
unattributed clusters grew through 2024.

## Capabilities

Per Hunt.io: exfiltration of files (.doc, .docx, .txt, .log), crypto wallet
theft, browser data, autofill, cookies, card data and passwords, plus
keylogging. Delivered through obfuscated macro attachments in phishing and
malspam, and through fake PoC exploits posted on GitHub.

## Notable events

- November 2025: Proofpoint published "VenomRAT is defanged", reporting a
  disruption to VenomRAT infrastructure and expecting pivots to other
  payloads. Read the brief before relying on any pre-disruption C2 data.
- Actors using VenomRAT also distribute njRAT, Remcos, XWorm and
  PDQ Connect; family attribution from a vendor tag alone is fragile.

## References

1. Proofpoint, Security brief: VenomRAT is defanged (2025-11-14)
2. Hunt.io, VenomRAT family page
3. Malpedia, Venom RAT family page

## Last reviewed

2026-11-28
