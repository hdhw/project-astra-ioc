<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# njRAT

Defensive reference for the njRAT family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Commodity Windows RAT, .NET |
| Also known as | Bladabindi, NJW0rm |
| Malpedia | [win.njrat](https://malpedia.caad.fkie.fraunhofer.de/details/win.njrat) |
| Status | Still active in 2026 despite its age |

## What it is

One of the oldest RATs still in circulation; its builder and source code have
circulated on underground forums for well over ten years, and it kept showing
up in incident response and fresh VirusTotal submissions through 2026. It and
DarkComet effectively laid the groundwork for the commodity RAT market: the
plugin systems, encrypted C2 channels and anti-analysis tricks later seen in
AsyncRAT, QuasarRAT and VenomRAT were present here a decade earlier.

## Capabilities

Per RedPacket Security's description carried on Malpedia: keystroke logging,
camera access, browser credential theft, reverse shell, file upload/download,
desktop viewing, process/file/registry manipulation, update/uninstall/restart,
and renaming the campaign ID.

## Who uses it

TA558 distributes njRAT alongside VenomRAT, Remcos, and more recently XWorm
and PDQ Connect. It also appears in the top-10 RAT set used in Nigerian BEC
scams (NetWire, DarkComet, NanoCore, LuminosityLink, Remcos, ImminentMonitor,
njRAT, Quasar, Adwind, Hworm).

## Astra triage notes

- njRAT-derived code is the substrate of newer builders: XWorm samples carry
  `Stub.Main`, `Stub.ClientSocket`, `Stub.Messages`, `Stub.USB`, `Stub.XLogger`
  class names straight from the njRAT codebase. A Bazaar "njrat" tag can be
  XWorm output; classify on capability set, not the tag.
- Age means detection coverage is broad, so fresh campaigns lean on crypters
  and repacking. Config extraction (host, port, campaign ID, registry key)
  is the reliable IOC path.

## References

1. Malpedia, njRAT family page
2. PBX Science, njRAT and DarkComet in 2026 (2026-07-29)
3. derp.ca, njRAT profile and 7-day C2 tracker

## Last reviewed

2026-11-28
