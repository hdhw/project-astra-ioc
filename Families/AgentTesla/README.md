<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Agent Tesla

> Widely used .NET commercial keylogger and information stealer whose leaked
> builders made it easy for many threat actors to obtain. (Unit 42)

## Overview

- **Aliases:** AgentTesla (MITRE S0331)
- **Category:** Keylogger / infostealer
- **Platform:** Windows, .NET (C#)
- **First known appearance:** Observed since at least 2014 (MITRE)
- **Development status:** Sold commercially; leaked builders circulate
- **Tracking classification:** Reference dossier

## Technical profile

.NET-based. Delivered predominantly via phishing email in published
reporting. No persistence pattern verified from the sources reviewed this
pass; consult cited reports for per-campaign detail.

## Capabilities and behavior

Per Unit 42: keystroke logging, clipboard capture, screenshots, and
harvesting of credentials and other data from browsers, email clients and
local files. Exfiltration over HTTP(S), SMTP, FTP or Telegram channels.

## MITRE ATT&CK

Tracked as Agent Tesla, Software [S0331](https://attack.mitre.org/software/S0331/).
Technique mappings live on the MITRE page; none are restated here without a
source.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Live IOC feeds
of record: abuse.ch [MalwareBazaar](https://bazaar.abuse.ch/browse/tag/AgentTesla/)
and ThreatFox for the family tag.

## Detection and analysis

Detection centers on the exfiltration pattern (SMTP/FTP/Telegram from a
userland .NET process) and on family YARA rules published by vendors; no
rule set is copied here. Avoid attributing every .NET keylogger to this
family: leaked builders mean output overlaps with lookalikes.

## References

1. Palo Alto Networks Unit 42, Agent Tesla research
2. MITRE ATT&CK, Agent Tesla (S0331): https://attack.mitre.org/software/S0331/
3. Malpedia, Agent Tesla family page

## Last reviewed

2026-11-28
