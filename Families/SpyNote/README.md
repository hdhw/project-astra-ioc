<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# SpyNote

> Long-standing Android RAT whose leaked source seeded a family of
> derivatives. (Malpedia, Cleafy)

## Overview

- **Aliases:** CypherRat, SpyMax
- **Category:** Mobile RAT
- **Platform:** Android
- **Tracking classification:** Reference dossier

## Technical profile

Abuses Android Accessibility services and other permissions (Cleafy).
Ecosystem is fragmented: the leaked base code spawned multiple publicly
available RAT tools whose variants differ in implementation but share the
architectural foundation and core capability set (Tarnowski, 2026-01-23).

## Capabilities and behavior

Per Cleafy via Malpedia: collect SMS messages and contact lists, record
audio and screen, perform keylogging, bypass 2FA, and track GPS locations.
Use in operations attributed to APT groups has also been observed
(Tarnowski), unusual for a commodity-tier mobile family and worth noting
when triaging.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass. Mobile
ATT&CK coverage for SpyNote exists at MITRE but was not pulled this pass;
verify there before mapping techniques.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Live feed of
record: abuse.ch MalwareBazaar and ThreatFox for the apk.spynote tag.

## Detection and analysis

The Accessibility-service abuse is the behavioral anchor. Variant sprawl
means attribution within the SpyNote ecosystem should state which
derivative is meant rather than collapsing all builds into one entry.

## References

1. Malpedia, SpyNote family page (Cleafy capability summary)
2. Tarnowski, SpyNote: Comprehensive Analysis of an Android RAT (2026-01-23)

## Last reviewed

2026-11-28
