<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Gh0st RAT

> Windows remote access tool famous for its source-code spread and its use
> against sensitive networks. (Malpedia)

## Overview

- **Aliases:** Gh0st RAT, Ghost RAT (Malpedia: win.ghost_rat)
- **Category:** RAT with espionage history
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

Per Malpedia's cited overview: a Windows "Remote Access Tool" that has been
used to hack into some of the most sensitive computer networks on Earth.
Its leaked source code spawned a long line of derivatives; Malpedia
documents Gh0stTimes as a custom RAT by the BlackTech actor based on
Gh0st.

## Capabilities and behavior

Per the cited capability list: full control of the infected host's remote
screen, real-time and offline keystroke logging, a live feed of the
webcam and microphone, and downloading remote binaries onto the host.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.ghost_rat tag.

## Detection and analysis

Derivative sprawl is the story: dozens of reskins share the Gh0st protocol
and strings. Treat "Gh0st-like" as a protocol family and name the specific
derivative when one is known (Gh0stTimes for BlackTech builds).

## References

1. Malpedia, Ghost RAT family page
2. Malpedia, Gh0stTimes family page (BlackTech lineage)

## Last reviewed

2026-11-28
