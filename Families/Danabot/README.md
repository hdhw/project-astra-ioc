<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# DanaBot

> Banking trojan and MaaS workhorse disrupted by the DOJ in May 2025,
> with its operators named. (Intel 471)

## Overview

- **Aliases:** DanaBot
- **Category:** Banking trojan
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

A banking trojan distributed as its own service tier; Intel 471
tracked campaigns using web-injects and identified the operator behind
a Mexican-banks campaign by module ID B3FD2A33E9F5012ECCF234B6548006EB.

## Capabilities and behavior

December 2024: a large-scale campaign compromised administrative hotel
and property-owner accounts on the Booking hospitality platform, then
targeted guests with upcoming bookings and social-engineered them into
revealing payment card details. April-May 2025: web-injects against
four Mexican banks. February 2025: Intel 471 observed
[Lumma](../Lumma/) info-stealer deployments ultimately facilitating a
DanaBot variant, showing the two families interlocking. On May 22,
2025 the US Department of Justice announced a multifaceted operation
against DanaBot's developers and operators; Defense Criminal
Investigative Service agents seized C2 servers including dozens of
virtual servers hosted in the US, and threat actors were named.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox.

## Detection and analysis

Post-takedown, expect residue rather than volume: watch for
reconstituted C2 on fresh infrastructure. See [QakBot](../QakBot/) and
[Gozi](../Gozi/) for the same banking tier.

## References

1. Intel 471, "DanaBot malware disrupted, threat actors named"
   (2025-08-20, covering the 2025-05-22 DOJ action)

## Last reviewed

2026-11-28
