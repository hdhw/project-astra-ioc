<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Necurs

> One of the world's largest criminal spam botnets, a rootkit-backed
> distribution platform from 2012. (NJCCIC, Malpedia)

## Overview

- **Aliases:** Necurs (Malpedia: win.necurs)
- **Category:** Botnet / spam distribution platform
- **Platform:** Windows (user mode and kernel mode components)
- **First known appearance:** Originally observed 2012 (NJCCIC)
- **Tracking classification:** Reference dossier

## Technical profile

A malware family with rootkit capabilities: both a user-mode and a
kernel-mode component access systems at the root level and dynamically
load additional modules (NJCCIC). Distributed via exploit kits and through
other malware, including the Zeus trojan. The botnet is composed of
smaller botnets distinguishable by the seed value in the domain generation
algorithm (DGA) code (Flashpoint, via NJCCIC).

## Capabilities and behavior

Its primary documented role is spam-based delivery at scale: Dridex and
Locky were delivered through Necurs spam campaigns, and Jaff ransomware
followed in May 2017. A February 2017 C2 decryption by Anubis Networks
showed bots requesting a spam module and a DDoS module, the latter able
to generate floods of HTTP and UDP requests. TrickBot used Necurs as its
install vehicle in its early years (see the [TrickBot](../TrickBot/)
dossier).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. The DGA
seed-based sub-botnet structure is the analysis anchor. Feed of record:
abuse.ch MalwareBazaar and URLhaus for the win.necurs tag.

## Detection and analysis

Historical but structurally instructive: Necurs is the reference case for
a spam-delivery platform whose value was its reach, not its own payload.
The kernel-mode rootkit component is the detection challenge; module
loading means a host can look clean until the spam module arrives.

## References

1. NJCCIC (New Jersey Cybersecurity), Necurs botnet profile
2. Malpedia, Necurs family page

## Last reviewed

2026-11-28
