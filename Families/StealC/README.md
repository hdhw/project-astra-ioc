<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# StealC

Defensive reference for the StealC family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Modular C++ infostealer sold as malware-as-a-service |
| Malpedia | [win.stealc](https://malpedia.caad.fkie.fraunhofer.de/details/win.stealc) |
| Status | Major C2 disruption June 2026; activity continues |

## What it is

A non-resident stealer advertised by its presumed developer "Plymouth" on
Russian-speaking underground forums and sold as MaaS since January 9, 2023.
Plymouth stated its development relies on other prominent stealers: Vidar,
Raccoon, Mars and RedLine, which shows in its output. The platform evolved
from a 32-bit DLL-dependent loader to a 64-bit, RC4-encrypted JSON config
model (Acronis).

## Behaviors worth knowing

- Locale check: terminates itself if the system locale is Russian,
  Ukrainian, Belarusian, Kazakh or Uzbek (Microsoft), a common
  former-USSR avoidance tell across this tier.
- Self-deletes after completing its tasks to reduce forensic evidence.
- StealC logs are initial-access currency: access brokers buy them and
  resell credentials to ransomware groups. Mandiant's M-Trends 2026 put the
  median time between initial access and handoff to a second group at 22
  seconds in 2025, so prevention, not detection speed, is the game.

## Notable events

- June 24, 2026: Microsoft's Digital Crimes Unit, with Europol and industry
  partners, disrupted and blocked the domains and C2 servers backing StealC
  and Amadey, the MaaS loader that has been one of StealC's primary delivery
  mechanisms since at least 2018 (per Microsoft's read).

## References

1. Microsoft Security Blog, StealC and Amadey breakdown (2026-06-24)
2. Acronis TRU, StealC threat catalog entry
3. Malpedia, Stealc family page

## Last reviewed

2026-11-28
