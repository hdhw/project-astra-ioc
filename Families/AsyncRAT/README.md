<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# AsyncRAT

Defensive reference for the AsyncRAT family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Open-source Windows RAT, .NET |
| Malpedia | [win.asyncrat](https://malpedia.caad.fkie.fraunhofer.de/details/win.asyncrat) |
| abuse.ch | [ThreatFox](https://threatfox.abuse.ch/browse/malware/win.asyncrat/) |
| Status | Long-running; actively hunted on abuse.ch feeds |

## What it is

An open-source remote administration tool published on GitHub, designed to
monitor and control other computers over an encrypted connection. The source
being public means every skill level runs it, and abuse vendors track a large,
continuous IOC flow under `win.asyncrat`.

## Capabilities

Keylogging, remote desktop control and the usual remote-administration set;
the encrypted channel is the design point.

## IOC flow

ThreatFox maintains a dedicated `win.asyncrat` malware tag with network
indicators (IPs, domains, URLs, hashes). The third-party aggregator isMalicious
reported about 20,028 IOCs attributed to the family in its snapshot; treat
aggregator counts as directional and pull live data from the ThreatFox page.

## Astra triage notes

- Open-source lineage means builder output is trivial to reskin; hash-only
  detection misses rebuilt binaries. Config recovery (C2 host/port/AES key)
  from recovered configs is the durable IOC.
- Cross-reference with XWorm and njRAT dossiers: the 2026 commodity RAT market
  overlaps heavily, and single samples carry architecture from several lineages.

## References

1. Malpedia, AsyncRAT family page
2. abuse.ch ThreatFox, win.asyncrat listing
3. isMalicious, AsyncRAT family aggregation (snapshot; date on page)

## Last reviewed

2026-11-28
