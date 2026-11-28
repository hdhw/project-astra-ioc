<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# ShadowPad

> Modular backdoor since 2015, exposed by a 2017 supply-chain attack on
> NetSarang and since reused across Chinese espionage sets. (Malpedia,
> hunt.io)

## Overview

- **Aliases:** ShadowPad (Malpedia: win.shadowpad)
- **Category:** Modular backdoor, espionage tooling
- **Platform:** Windows
- **First known appearance:** Active since 2015; publicly surfaced July
  2017 via the NetSarang supply-chain compromise
- **Tracking classification:** Reference dossier

## Technical profile

A sophisticated modular backdoor first discovered in a supply-chain
attack against NetSarang software in 2017 (hunt.io). Evasion relies on
dynamic API resolution and modified control flow, which frustrate
traditional signature-based detection.

## Capabilities and behavior

Used by various Chinese threat groups for cyber espionage, intellectual
property theft and data surveillance. hunt.io links it to APT41
(Winnti), Earth Lusca and Tonto Team. Targeted industries include
telecommunications, manufacturing, transportation, energy and financial
institutions.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.shadowpad tag.

## Detection and analysis

The supply-chain origin is the case study: it shipped inside legitimately
signed NetSarang Xshell/Xftp builds. See [PlugX](../PlugX/) and
[Winnti](../Winnti/) for adjacent espionage tooling, and root README's
supply-chain notes.

## References

1. Malpedia, ShadowPad family page
2. hunt.io, ShadowPad malware family description

## Last reviewed

2026-11-28
