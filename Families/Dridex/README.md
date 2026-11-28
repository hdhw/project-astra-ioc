<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Dridex

> Evil Corp's banking botnet: Word macros, £20 million a year, and one
> of the most sanctioned crews in cybercrime. (Wikipedia, Malpedia)

## Overview

- **Aliases:** Dridex, Bugat, Cridex (Malpedia: win.dridex)
- **Category:** Banking trojan / botnet
- **Platform:** Windows
- **Attribution:** Evil Corp (also known as Dridex and INDRIK SPIDER),
  a Russian hacking group active since 2009 led by Maksim Yakubets
- **Tracking classification:** Reference dossier

## Technical profile

Specializes in stealing bank credentials through Microsoft Word
macros: Windows users opening malicious email attachments in Word or
Excel trigger macros that download Dridex (Wikipedia). OxCERT describes
it as an evasive, information-stealing variant whose goal is to acquire
as many credentials as possible and return them via an encrypted tunnel
to a command-and-control server; C2 servers are numerous and scattered,
so if one is unreachable the malware tries another (Malpedia). IBM
X-Force documented a version abusing the AtomBombing code injection
technique.

## Capabilities and behavior

By 2015 Dridex was one of the most prevalent financial malware strains,
with theft estimated at GBP 20 million in the UK and USD 10 million in
the US and attacks reported in more than 20 countries. October 2015
UK/US actions disrupted the botnet and saw the Bugat botnet
administrator arrested (US DOJ). The group later announced a shift
toward cryptocurrency wallet targeting (Softpedia, 2016) and pushed
malware through a Microsoft Word zero-day in April 2017 (Ars
Technica).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.dridex tag.

## Detection and analysis

Macro-enabled maldocs remain the front door; watch for the AtomBombing
injection pattern in older builds. The SocGholish research thread notes
possible Dridex overlap with DEV-0243 and Raspberry Robin
distribution; see [SocGholish](../SocGholish/) for that thread.

## References

1. Wikipedia, "Dridex" (retrieved 2026-11)
2. Malpedia, Dridex family page (OxCERT, IBM X-Force summaries)

## Last reviewed

2026-11-28
