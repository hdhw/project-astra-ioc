<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Emotet

> Banking trojan turned botnet and loader, once called "the world's most
> dangerous malware" by Europol; disrupted January 2021, returned November
> 2021, still active. (ESET, Europol, DOJ)

## Overview

- **Aliases:** Emotet (operator tracked as Mealybug by ESET)
- **Category:** Loader / botnet / banking trojan (historical)
- **Platform:** Windows
- **First known appearance:** Banking trojan origins, later botnet
- **Development status:** Active after the 2021 takedown and comeback
- **Tracking classification:** Reference dossier

## Technical profile

Started as a banking trojan, evolved into a botnet that delivers third-party
malware. Spreads via spam email; also delivered via known vulnerabilities
and brute force per a US HHS briefing. Offered as Infrastructure-as-a-Service.
Post-comeback changes per ESET: RSA replaced with elliptic-curve crypto, two
embedded public keys in every downloader module (one for ECDH key exchange,
one for DSA signature verification), 64-bit architecture, and new
obfuscations. Scale per HHS (late-2022 era): about 130,000 unique bots
across 179 countries.

## Capabilities and behavior

Exfiltrates information and delivers third-party malware; the botnet is
rented out, making it a delivery-tier node for the rest of the scene.
Healthcare is a heavily targeted sector (DOJ/HHS).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash or C2 values verified from the sources reviewed this pass. Emotet
C2 lists rotate constantly; the feed of record is abuse.ch
[ThreatFox](https://threatfox.abuse.ch/browse/malware/win.emotet/) and the
Emotet tag on MalwareBazaar. Historical takedown material (January 2021,
eight countries via Eurojust/Europol) is documented in the references.

## Detection and analysis

Key behavioral anchors from the cited research: spam-borne macro/URL
delivery chains, the ECC+DSA double-key module structure post-2021, and
module-based payloads. Verify any sample against the post-comeback
architecture before applying pre-takedown rules.

## References

1. ESET WeLiveSecurity, What's up with Emotet? (2023-07-06)
2. US HHS, Emotet: The Enduring and Persistent Threat (2023-11-16)
3. Europol/DOJ January 2021 takedown reporting

## Last reviewed

2026-11-28
