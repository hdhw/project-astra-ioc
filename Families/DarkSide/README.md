<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# DarkSide

> Ransomware-as-a-service crew behind the May 2021 Colonial Pipeline
> attack, the incident that put ransomware on the energy-sector policy
> map. (Trend Micro, Wikipedia)

## Overview

- **Aliases:** DarkSide
- **Category:** Ransomware, RaaS
- **Platform:** Windows
- **First known appearance:** First spotted August 2020 (Trend Micro)
- **Attribution:** Believed to have originated in Eastern Europe (FBI)
- **Tracking classification:** Reference dossier

## Technical profile

A relatively new family when the Colonial Pipeline attack hit, with
version 2.0 of its ransomware released March 2021 (Trend Micro).
Part of its execution code checks the geolocation of potential victims
to avoid companies in CIS countries, which researchers read as a hint
about where its actors reside and a way to dodge law enforcement in
those jurisdictions.

## Capabilities and behavior

On May 7, 2021, DarkSide hit Colonial Pipeline, the fuel line carrying
gasoline and jet fuel to the US Southeast, forcing a full operational
shutdown. The company paid 75 bitcoin (about USD 4.4 million) within
hours, overseen by the FBI, and DarkSide provided an IT tool to restore
the system. Beyond encryption the group exfiltrated over 100 GB of
corporate data (Trend Micro). After the attack the group published a
statement on its leak site claiming it did not wish to create problems
for society and that its goal was simply to make money. The US State
Department offered a USD 10 million reward for information leading to
the arrest of DarkSide members.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.darkside tag.

## Detection and analysis

Naming hazard: this ransomware family shares its name with the
repo's first-party [DarkSideRAT](../DarkSideRAT/) dossier, which covers
an unrelated RAT family. Keep the two apart when triaging feeds. DarkSide
also rebranded into BlackMatter after the Colonial fallout; see
[ALPHV](../ALPHV/) and [BlackCat](../ALPHV/) coverage for the lineage.

## References

1. Trend Micro, "What We Know About Darkside Ransomware and the US
   Pipeline Attack" (2021-05-12)
2. Wikipedia, "Colonial Pipeline ransomware attack" (retrieved
   2026-11)

## Last reviewed

2026-11-28
