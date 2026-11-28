<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# IcedID

> Banking malware turned loader, first observed 2017, a fixture of the
> Emotet/TrickBot era and after. (Proofpoint via Malpedia)

## Overview

- **Aliases:** BokBot (Malpedia: win.icedid)
- **Category:** Banking trojan / loader
- **Platform:** Windows
- **First known appearance:** 2017 (Proofpoint)
- **Tracking classification:** Reference dossier

## Technical profile

Per Proofpoint's architecture notes: an initial loader contacts a Loader C2
server, downloads the standard DLL Loader, which delivers the standard
IcedID Bot. The November 2022 "IcedID Lite" variant uses a static URL to
download a bot pack (`botpack.dat`), producing a Lite DLL loader and a
forked Bot that drops the webinjects and backconnect functionality used
for banking fraud.

## Capabilities and behavior

Steals banking credentials, targeting businesses: banks in North America
and selected UK banking organizations, corporate accounts, payment card
providers, payroll, webmail and e-commerce (ANY.RUN). Behaviorally, it
creates a local proxy to intercept and control the user's web traffic and
redirects bank visits to attacker-controlled replica pages. As a loader it
delivers additional malware, including ransomware.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Structural
tell from Proofpoint: the `botpack.dat` pack filename in Lite builds. Feed
of record: abuse.ch MalwareBazaar and ThreatFox for the win.icedid tag.

## Detection and analysis

The local-proxy traffic interception is the behavioral anchor: a userland
process proxying browser traffic is abnormal. Lite builds drop banking
webinjects, so absence of webinjects does not rule the family out.

## References

1. Malpedia, IcedID family page (Proofpoint architecture notes)
2. ANY.RUN, IcedID malware overview

## Last reviewed

2026-11-28
