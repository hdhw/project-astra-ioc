<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Phobos

> Ransomware distributed through hacked RDP servers, later customized
> by the 8Base group. (Malpedia)

## Overview

- **Aliases:** Phobos (Malpedia: win.phobos); related customized builds
  used by the 8Base group
- **Category:** Ransomware
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

Malwarebytes describes Phobos as one of the ransomware families
distributed via hacked Remote Desktop (RDP) connections; hacked RDP
servers are a cheap commodity on the underground market and an
attractive, cost-efficient dissemination vector for threat groups
(Malpedia).

## Capabilities and behavior

The 8Base group, active at scale in summer 2023 with an opportunistic
pattern across varied industries, uses customized Phobos delivered
with [SmokeLoader](../SmokeLoader/), pairing encryption with
"name-and-shame" techniques (Malpedia's 8Base entry).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.phobos tag.

## Detection and analysis

RDP hardening is the whole defense story for this tier: exposed RDP
plus a Phobos sample is the expected incident shape. See
[MedusaLocker](../MedusaLocker/) for the other RDP-first family and
root README's Ransomware section.

## References

1. Malpedia, Phobos family page (Malwarebytes summary)
2. Malpedia, 8Base family page

## Last reviewed

2026-11-28
