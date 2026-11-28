<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Kinsing

> Go-written cryptomining worm that has haunted Linux and container
> estates since early 2020. (Sekoia)

## Overview

- **Aliases:** Kinsing, H2Miner; named for the binary dropped on
  infected systems
- **Category:** Cryptominer / worm
- **Platform:** Linux primarily; Windows activity observed
- **First known appearance:** First analyzed early 2020; remains
  active and evolving
- **Tracking classification:** Reference dossier

## Technical profile

A malware family written in Go that primarily targets Linux servers and
cloud and container environments to mine cryptocurrency. It behaves
like a worm, spreading on its own by scanning for and compromising
exposed or misconfigured systems, and follows the vulnerabilities and
the infrastructure, which is why it has persisted for years (Sekoia,
2026-06-22).

## Capabilities and behavior

Looks for other cryptominers already on the host, in running processes
and scheduled tasks, and kills them to claim the machine's resources.
Deploys a cryptominer, typically XMRig configured to mine Monero into
the attacker's wallet. Establishes persistence with cron jobs or system
services that re-download and relaunch the malware, so removing the
miner alone does not clean the system. More recent activity expands
beyond Linux toward Windows, where the miner is disguised under a
legitimate-sounding name, and pairs mining with additional
post-exploitation tooling and backdoors.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.kinsing and
els.kinsing tags.

## Detection and analysis

Treat unexplained processor load on internet-facing Linux hosts as a
Kinsing lead until the persistence layer is checked; cron and service
persistence outlives the miner binary. See [Mirai](../Mirai/) and
[Gafgyt](../Gafgyt/) for the other worm-spreading Linux tier.

## References

1. Sekoia glossary, "Kinsing malware" (2026-06-22)

## Last reviewed

2026-11-28
