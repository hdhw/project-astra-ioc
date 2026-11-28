<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Adwind

> Generic name for a family of Java-based RATs sold as malware-as-a-service,
> rebranded at least seven times since 2012. (Malpedia, Unit 42)

## Overview

- **Aliases:** UnReCoM, AlienSpy, JSocket, JBifrost, UnknownRat,
  JConnectPro, Frutas (first family member, early 2012); JRAT is a
  different codebase by a different author, not an Adwind rebrand
  (Unit 42)
- **Category:** RAT
- **Platform:** Cross-platform via Java (Malpedia tags it jar.adwind)
- **First known appearance:** Early 2012 ("Frutas", Unit 42)
- **Development status:** Author's trail went cold after
  unknownsoft[.]com and jconnectpro[.]info went down (Unit 42); cracked
  copies of family builds circulated for years
- **Tracking classification:** Reference dossier

## Technical profile

Java-based; distributed as JAR attachments or via malspam URLs (Malpedia).
Documented persistence: `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`
run key. Hiding: uses attrib.exe. Not known to be proxy-aware.

## Capabilities and behavior

Per Malpedia's functional notes: collect system and user information,
terminate processes, log keystrokes, take screenshots and access the
webcam, steal cached passwords from local or web forms, download and
execute malware, modify the registry, download components, conduct DoS
attacks, and acquire VPN certificates.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

Historical, dated: `unknownsoft[.]com` and `jconnectpro[.]info` (Unit 42,
author's own storefronts, now defunct). No hash values verified from the
sources reviewed this pass. Live feed of record: abuse.ch MalwareBazaar and
ThreatFox for the jar.adwind tag.

## Detection and analysis

Java JAR delivery is the funnel: JAR attachments in mail, JARs from malspam
URLs, and a documented Java-RAT crypting service used to evade signatures
(Unit 42). Attribution within the family needs alias care: seven-plus
rebrands, and cracked copies blur lineage further.

## References

1. Malpedia, AdWind family page
2. Unit 42, The Legend of Adwind: A Commodity RAT Saga in Eight Parts (2024-06-07)

## Last reviewed

2026-11-28
