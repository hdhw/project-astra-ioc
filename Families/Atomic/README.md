<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Atomic (AMOS)

> The dominant macOS infostealer of 2025, now arriving through ClickFix
> terminal tricks and poisoned search results. (Sophos, Unit42)

## Overview

- **Aliases:** Atomic Stealer, AMOS, Atomic macOS Stealer; variant
  "SHAMOS" (CrowdStrike, August 2025)
- **Category:** Infostealer, MaaS
- **Platform:** macOS
- **Tracking classification:** Reference dossier

## Technical profile

A macOS infostealer family in active, continually evolving development;
Unit42 notes its indicators change constantly and reviews an infection
from August 2026 delivered by an instructional page claiming to
install a "macOS toolkit". Configuration flags observed in the wild
include CONFIG_STEAL_FINDER, CONFIG_STEAL_NOTES_API and
CONFIG_STEAL_HISTORY driving collection routines (Sophos).

## Capabilities and behavior

Sophos ranks AMOS the significant macOS threat of the moment: it
accounted for almost 40% of their macOS protection updates in 2025,
more than double any other macOS malware family, and almost half of
macOS stealer customer reports in the three months before their
2026-05-14 post. Delivery spans ClickFix-style ruses tricking users
into running terminal commands, poisoned search results around
ChatGPT/Grok conversations (Huntress, December 2025), and broader
infostealer expansion into macOS abusing trusted platforms (Microsoft,
February 2026).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass; Unit42
cautions indicators rotate constantly. Feed of record: abuse.ch
MalwareBazaar and ThreatFox.

## Detection and analysis

Static IOCs for AMOS age in weeks; anchor on the delivery pattern
(fake "macOS toolkit" pages, ClickFix commands) instead. See
[Banshee](../Banshee/) for the other big macOS MaaS stealer.

## References

1. Sophos, "Why AMOS matters: The macOS malware stealing data at
   scale" (2026-05-14)
2. Unit42, "Atomic macOS (AMOS) Stealer Activity" (2026-09-16)

## Last reviewed

2026-11-28
