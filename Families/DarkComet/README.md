<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# DarkComet

Defensive reference for the DarkComet family from **project astra**.
Compiled 2026-11-28 from cited public sources. Static analysis only; no
binaries are hosted here.

## At a glance

| | |
| --- | --- |
| Type | Commodity Windows RAT with a GUI controller |
| Malpedia | [win.darkcomet](https://malpedia.caad.fkie.fraunhofer.de/details/win.darkcomet) |
| abuse.ch | ThreatFox tags IOCs as win.darkcomet |
| Status | Development abandoned, but still circulating |

## What it is

One of the most famous commodity RATs, developed by Jean-Pierre Lesueur from
2008. After it was used against Syrian civil war targets in 2011, Lesueur
stopped development, but the binaries keep circulating: classic RAT
functionality (system control through a simple GUI, remote desktop, key
logging, password recovery) with dated but stable tooling.

## Astra triage notes

- An abandoned family is still worth tracking: old binaries persist on
  victims, and builders' output remains common in low-skill campaigns.
- ThreatFox's win.darkcomet tag is the live IOC feed of record; several
  families of this generation share overlapping tooling, so verify config
  fields (C2 host, port, mutex) before attributing.

## References

1. Malpedia, DarkComet family page
2. abuse.ch ThreatFox, win.darkcomet IOC tag

## Last reviewed

2026-11-28

## Aliases

Microsoft detects this family as Win32/Fynloski.
