<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Dharma

> Long-running Dharma/CrySIS ransomware line, RDP-delivered, ancestor of
> Phobos. (Malpedia, Malwarebytes)

## Overview

- **Aliases:** CrySIS (Malwarebytes detection: Ransom.Crysis)
- **Category:** Ransomware
- **Platform:** Windows
- **First known appearance:** Evolving since 2016 (Malwarebytes)
- **Development status:** Still circulating; line continues in Phobos
- **Tracking classification:** Reference dossier

## Technical profile

Delivered by manual attacker intrusion: internet-wide scans for RDP
(typically TCP 3389), password brute force, then hands-on install
(Malpedia/Malwarebytes). Also distributed as spam attachments, notably with
double file extensions that look harmless under default Windows settings.

## Capabilities and behavior

Encrypts files and appends family extensions. Malwarebytes documented the
extension set: .crysis, .dharma, .xtbl, .combo, .cezar, .bip, .gamma,
.java, .adobe, .btc, .best and many more, cycling per campaign. A
documented social-engineering trick: an installer bundling an outdated
removal tool from a well-known security vendor to lower the victim's guard.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

Documented indicators: the extension list above; RDP/3389 exposure as the
delivery precondition. No hash values verified from the sources reviewed
this pass. Live feed of record: abuse.ch MalwareBazaar, win.dharma tag.

## Detection and analysis

Extension-pattern matching is the cheapest detection, but the set rotates,
so treat it as version-dependent. Lineage matters: Phobos descends from
this family, so see [Phobos](../Phobos/) for the successor and its
cross-links (8Base).

## References

1. Malpedia, Dharma family page
2. Malwarebytes Labs, Threat spotlight: CrySIS aka Dharma (2019-05)

## Last reviewed

2026-11-28
