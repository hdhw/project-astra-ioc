<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Vidar

Defensive reference for the Vidar family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | C-language infostealer (2.x), fork of Arkei |
| Malpedia | [win.vidar](https://malpedia.caad.fkie.fraunhofer.de/details/win.vidar) |
| abuse.ch | [ThreatFox](https://threatfox.abuse.ch/browse/malware/win.vidar/) |
| Status | As of late 2026, among the most active stealer families |

## What it is

Vidar is a fork of the Arkei stealer and was among the first to grab data
from 2FA software and the Tor Browser. Vidar 2.0, released 2025-10-06 by a
developer tracked as "Loadbaks", moved to a C-based multithreaded
architecture and added an AppBound memory-injection bypass. Acronis TRU
(2026-09-23) reports it became the most active family on the Russian Market
as Lumma and Rhadamanthys declined following law-enforcement action.

## Delivery

- Malvertising: sponsored ads for popular or cracked software, redirecting
  to password-protected archives dressed as installers. Unit 42 documented a
  Vidar-and-XMRig campaign against SMBs in April 2026 on this pattern.
- Abused GitHub releases, fake security prompts (ClickFix/FileFix) and
  spoofed installers.
- Sandbox evasion: anti-analysis and environment checks before payload work;
  victims may be walked through PowerShell or Run-dialog pastes.

## Astra triage notes

- Version 1.x and 2.x differ sharply; classify the family first, then split
  on build era before comparing configs or IOCs.
- The AppBound bypass means Chrome's app-bound encryption is not a barrier
  for current builds; treat browser data as fully exposed in triage.

## References

1. Malpedia, Vidar family page
2. Acronis TRU, Vidar threat catalog entry (updated 2026-09-23)
3. abuse.ch ThreatFox, win.vidar listing

## Last reviewed

2026-11-28
