<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# AZORult

> Credential and payment-card stealer with loader features, documented in
> depth by US HHS. (Malpedia, HHS)

## Overview

- **Aliases:** AZORult (Malpedia: win.azorult)
- **Category:** Infostealer / loader
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

Per Malpedia: a credential and payment-card information stealer; version 2
added support for .bit domains. Observed operating alongside Chthonic and
dropped by Ramnit, marking it as a node in the older banking-malware
distribution web.

## Capabilities and behavior

Per HHS (2020-04-16): steals credentials from the victim's browser and from
files belonging to common software such as Skype, Telegram and Steam;
performs system reconnaissance (GUID, architecture and language, username
and computer name); can call WTSQueryUserToken and CreateProcessAsUser to
start a new process with local system privileges. C2 addressing uses an
XOR key for content decryption and Base64 decoding of the C2 address (HHS
maps this to T1140).

## MITRE ATT&CK

The HHS report documents T1140 (Deobfuscate/Decode Files or Information)
for AZORult's config decoding. No other mappings verified this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.azorult tag.

## Detection and analysis

The XOR+Base64 config scheme is the structural tell for config extraction;
the token-manipulation privilege path is the behavioral one. Family age
means old samples dominate public corpora; verify build generation before
comparing against recent telemetry.

## References

1. Malpedia, AZORult family page
2. US HHS, AZORult Malware report (2020-04-16)

## Last reviewed

2026-11-28
