<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Banshee

> macOS stealer sold as MaaS from August 2024, then dumped with full
> source code two months later. (DarkAtlas, PCrisk)

## Overview

- **Aliases:** Banshee Stealer
- **Category:** Infostealer, MaaS
- **Platform:** macOS
- **First known appearance:** Surfaced in underground communities
  August 13, 2024, promoted by actor "0xe1" on the XSS Forum
  (DarkAtlas)
- **Tracking classification:** Reference dossier

## Technical profile

A sophisticated, full-featured infostealer designed to infiltrate macOS
systems, silently harvest sensitive data and exfiltrate it to threat
actors (DarkAtlas). Offered under a MaaS model at USD 1,500 per month;
PCrisk saw USD 3,000 per month on forums and USD 1,999 per month on
Telegram. On October 17, 2024 the operator announced the sale of the
entire project with full source code and infrastructure access, and the
builder backend was rewritten to cut payload generation time, with
promotion pushed through a Telegram channel (giveaways included).

## Capabilities and behavior

Distribution depends on the buyer: phishing and social engineering
generally, bundling inside fake or modified apps from unofficial
sources (cracked software, repacks, "free" premium tools), and fake
updates or installers disguised as legitimate updates for popular
software such as Google Chrome or system utilities (DarkAtlas,
PCrisk).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox.

## Detection and analysis

The source-code sale means expect divergent private builds; family
identification should lean on behavior, not one build's strings. See
[Atomic](../Atomic/) for the co-dominant macOS stealer.

## References

1. DarkAtlas, "In-Depth Technical Analysis of Banshee Stealer"
   (2026-05-04)
2. PCrisk, "Banshee Stealer (Mac)" (updated 2026-05-15)

## Last reviewed

2026-11-28
