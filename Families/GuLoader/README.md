<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# GuLoader (CloudEyE)

> VB6-wrapped shellcode downloader that has shipped the commodity
> stealer/RAT tier for years. (Malpedia, CrowdStrike)

## Overview

- **Aliases:** GuLoader, CloudEyE (Malpedia: win.cloudeye; CloudEyE was
  the later name)
- **Category:** Downloader / loader
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

Per Malpedia: a small VB5/6 downloader that typically downloads RATs and
stealers such as Agent Tesla, Arkei/Vidar, Formbook, Lokibot, Netwire and
Remcos, often but not always from Google Drive; the downloaded payload is
XOR-encrypted ("xored"). CrowdStrike's deep dive: the VB6 executable is a
wrapper around a shellcode core that changes each campaign to evade AV
detections; downloaded payloads are encrypted with a hard-coded XOR key,
which also hampers file-sharing providers' malware identification. The
shellcode itself is encrypted and heavily obfuscated.

## Capabilities and behavior

Delivered via spam email campaigns with archived attachments. Anti-analysis
is a feature: the shellcode scans system calls and restores the first 5
bytes of hooked NTDLL functions to their original bytes, unhooking
anti-malware API hooks before payload delivery.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and URLhaus for the win.cloudeye /
guloader tags.

## Detection and analysis

A GuLoader hit is a delivery-stage finding: the payload behind it is the
real question, and the loader's usual downstream families are documented
above. See [AgentTesla](../AgentTesla/), [FormBook](../FormBook/),
[Remcos](../Remcos/) and [Vidar](../Vidar/). The NTDLL-unhooking behavior
is a strong dynamic-detection anchor; static rules age quickly because
the wrapper changes per campaign.

## References

1. Malpedia, CloudEyE family page
2. CrowdStrike, GuLoader: peering into a shellcode-based downloader
   (2025-01-02)

## Last reviewed

2026-11-28
