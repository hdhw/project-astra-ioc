<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Rhadamanthys

Defensive reference for the Rhadamanthys family from **project astra**.
Compiled 2026-11-28 from cited public sources. Static analysis only; no
binaries are hosted here.

## At a glance

| | |
| --- | --- |
| Type | C++ infostealer with a layered loader chain, sold as MaaS |
| Malpedia | [win.rhadamanthys](https://malpedia.caad.fkie.fraunhofer.de/details/win.rhadamanthys) |
| Status | Active, with reported decline after law-enforcement pressure |

## What it is

A C++ information stealer whose chain runs in three components: dropper,
shellcode, and the stealer itself (the "Nsis module"). The shellcode layer
carries the evasion: exception-handling manipulation, a mutex created to
simulate legitimate processes, and API unhooking, plus config decryption and
network functions. Its design philosophy is feature volume rather than
precision: an expansive list of targeted applications and crypto platforms.

## Delivery

PCrisk-documented pattern: malicious websites mirroring legitimate software
(AnyDesk, Zoom, Notepad++ and others), the classic cracked-software drive.

## Market context

Per Acronis's catalog, Rhadamanthys declined following law enforcement
action alongside Lumma. Treat volume claims for this family as dated and
verify against current abuse.ch feeds before quoting.

## References

1. ANY.RUN, Rhadamanthys malware overview (2026-09-14)
2. Malpedia, Rhadamanthys family page (PCrisk delivery note)
3. Acronis TRU, Vidar threat catalog entry (market context)

## Last reviewed

2026-11-28
