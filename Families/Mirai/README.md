<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Mirai

> The botnet that made IoT compromise mainstream, first identified August
> 2016, still a template for embedded-device malware. (Malpedia)

## Overview

- **Aliases:** Mirai (Malpedia: elf.mirai, win.mirai)
- **Category:** Botnet, IoT/Linux
- **Platform:** Linux on exposed networking devices
- **First known appearance:** Found August 2016 by MalwareMustDie; the
  name means "future" in Japanese
- **Tracking classification:** Reference dossier

## Technical profile

One of the first significant botnets targeting exposed networking devices
running Linux. Modern variants target a wide range of networked embedded
devices: IP cameras, home routers across many vendors, and other IoT
devices.

## Capabilities and behavior

The family's enduring role is wholesale compromise of weakly-credentialed
embedded devices for DDoS-scale botnets. See [Gafgyt](../Gafgyt/), the
other foundational Linux/IoT bot family, for the parallel lineage.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the elf.mirai tag.

## Detection and analysis

The defensive lever is not on the endpoint: default credentials and
unpatched firmware on cameras and routers are the whole attack surface,
so inventory and harden exposed devices. Mirai's leaked source code made
it the base of countless derivatives; treat "Mirai-like" scanning as a
persistent background condition of the internet.

## References

1. Malpedia, Mirai family page (elf.mirai)

## Last reviewed

2026-11-28
