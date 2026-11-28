<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# SystemBC

> The SOCKS5 proxy-and-loader that quietly moved intrusion traffic for
> ransomware crews since August 2019. (Malpedia, Sophos)

## Overview

- **Aliases:** SystemBC (Malpedia: win.systembc)
- **Category:** Loader / proxy malware
- **Platform:** Windows; multiplatform per Malpedia
- **First known appearance:** Active since August 2019
- **Tracking classification:** Reference dossier

## Technical profile

A multiplatform proxy malware that creates SOCKS5 network tunnels in
the victim's network and connects to its C2 server using a custom,
RC4-encrypted protocol. It can also download and execute additional
malware, with payloads either written to disk or mapped into memory
(Malpedia).

## Capabilities and behavior

Seen in the wild inside ransomware intrusions: Sophos documented
Cobalt Strike, SystemBC and the C:\perflogs directory in the Egregor
incidents it examined (see [Egregor](../Egregor/)), matching behavior
from a Ryuk attack investigated in September 2020.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.systembc tag.

## Detection and analysis

The SOCKS5 tunnel is the operational point: outbound proxy traffic
from an otherwise quiet host is the signal, and SystemBC's presence
usually means a human-operated intrusion is in progress rather than a
commodity blast. See [Egregor](../Egregor/) and
[Ryuk](../Ryuk/) for the intrusions it serviced.

## References

1. Malpedia, SystemBC family page
2. Sophos, "Egregor ransomware: Maze's heir apparent" (2020-12-08)

## Last reviewed

2026-11-28
