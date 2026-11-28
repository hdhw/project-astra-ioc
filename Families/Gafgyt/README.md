<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Gafgyt (Bashlite)

> Linux/IoT DDoS botnet family first discovered 2014, one of the two
> foundational embedded-device bot lineages. (Malpedia, Trend Micro)

## Overview

- **Aliases:** Gafgyt, Bashlite, Bash0day lineage (Malpedia: elf.bashlite)
- **Category:** Botnet, IoT/Linux
- **Platform:** Linux
- **First known appearance:** First discovered 2014 (Trend Micro)
- **Tracking classification:** Reference dossier

## Technical profile

A malware family that infects Linux systems to launch distributed
denial-of-service attacks. Originally also known as Bashdoor, a term that
now refers to the exploit method it used. Earlier iterations exploited
Shellshock (CVE-2014-7169) to gain initial access (Trend Micro).

## Capabilities and behavior

Large-scale DDoS from compromised IoT devices; documented attacks of up
to 400 Gbps (Malpedia). Runs the same ecological niche as
[Mirai](../Mirai/): weakly-protected embedded devices conscripted into
rentable botnets.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the elf.bashlite tag.

## Detection and analysis

Like Mirai, defense lives at the device layer: patch IoT firmware,
eliminate default credentials, and firewall device management planes.
Source-code spread means dozens of derivative strains exist; classify on
protocol and module set rather than per-strain names.

## References

1. Malpedia, Bashlite family page
2. Trend Micro threat encyclopedia, GAFGYT

## Last reviewed

2026-11-28
