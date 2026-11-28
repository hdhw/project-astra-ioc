<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Vidar

> Late-2018 Arkei fork that became one of the most common stealers, and
> sometimes the front door for ransomware. (Malpedia, hunt.io)

## Overview

- **Aliases:** Vidar (Malpedia: win.vidar)
- **Category:** Infostealer, MaaS
- **Platform:** Windows
- **First known appearance:** Popped up late 2018 (hunt.io)
- **Tracking classification:** Reference dossier

## Technical profile

A forked malware based on Arkei (see [Mars](../Mars/) for the same
stealer line's other descendants); Malpedia notes it was one of the
first stealers to grab information on 2FA software and the Tor Browser.
hunt.io describes it as a malware-as-a-service product whose
versatility made it one of the most common info stealers in the threat
landscape. Because it is available to anyone, attributing attacks to
specific actors is hard, though Scattered Spider has been seen running
Vidar campaigns.

## Capabilities and behavior

Steals browser data including autofill entries, cookies, browsing
history and saved credentials, targets cryptocurrency wallets, and
collects system information such as IP addresses and installed
software for a full profile of the victim's environment. Vidar can
also act as a downloader for other malware, including ransomware
(hunt.io).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.vidar tag.

## Detection and analysis

The downloader role means a Vidar hit can precede a ransomware
detonation; triage recent Vidar detections as pre-encryption warning
signals. See [Arkei-era peers](../Mars/) and
[Raccoon](../Raccoon/) for the same MaaS tier.

## References

1. Malpedia, Vidar family page
2. hunt.io, Vidar: Windows info-stealing malware analysis

## Last reviewed

2026-11-28
