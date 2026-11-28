<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Kpot (Khalesi)

> MaaS infostealer known to trackers as KPOT Stealer and to its sellers as
> Khalesi. (Malpedia, Huntress)

## Overview

- **Aliases:** Kpot, KPOT Stealer (Malpedia: win.kpot_stealer); Khalesi
  (Huntress)
- **Category:** Infostealer, MaaS
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

An information-stealing trojan distributed through phishing emails and
malicious websites (Malpedia). Huntress documents it as sold as a
malware-as-a-service offering, spreading via phishing and using
obfuscation and encryption to evade detection while exfiltrating data.

## Capabilities and behavior

Steals passwords, credit card numbers and other personal information
(Malpedia), with persistence documented by Huntress's threat library.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

Infrastructure and sample hashes rotate frequently, so current indicators
are best sourced from continuously maintained feeds rather than static
lists (Derp's Khalesi guidance). Feed of record: abuse.ch MalwareBazaar
and ThreatFox for the win.kpot_stealer tag.

## Detection and analysis

Static IOC lists age fast for this family; the durable value is the
behavioral profile (phishing delivery, obfuscated MaaS build, credential
exfiltration). Verify build generation before comparing configs.

## References

1. Malpedia, KPOT Stealer family page
2. Huntress threat library, Khalesi malware
3. Derp, Khalesi profile and 7-day C2 tracker

## Last reviewed

2026-11-28
