<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# DcRat

Defensive reference for the DcRat family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Commodity Windows RAT, .NET |
| Malpedia | [win.dcrat](https://malpedia.caad.fkie.fraunhofer.de/details/win.dcrat) |
| abuse.ch | Large, active IOC footprint across MalwareBazaar and ThreatFox |
| Status | Around since at least June 2019; still circulating |

## What it is

Per Malpedia, a "typical RAT" that has been around since at least June 2019:
the builder-kit tier of the commodity RAT market, sold cheaply and used
heavily by low-skill operators. Sandbox submissions show the same pattern as
the rest of the scene: game- and tool-themed lures (a documented sample rode
a `fivem_spoofer` package) carrying the RAT behind a loader.

## IOC footprint

The third-party aggregator isMalicious counted about 6,200 IOCs attributed
to DcRat across abuse.ch feeds in its snapshot (82 domains, 370 IPs, 136
URLs, 5,612 hashes). Aggregator counts are directional; pull live lists from
the abuse.ch pages for the family.

## Astra triage notes

- Same lineage caution as njRAT and XWorm: builder output is reskinned
  constantly, so hash-only tracking misses rebuilt binaries. Config
  extraction (C2 host, port, key) is the durable path.
- Overlaps with QuasarRAT delivery chains in published reporting; a single
  lure can carry either.

## References

1. Malpedia, DcRat family page
2. isMalicious, DcRat family aggregation (snapshot; date on page)
3. abuse.ch MalwareBazaar, dcrat-tagged samples

## Last reviewed

2026-11-28
