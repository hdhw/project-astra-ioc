<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Locky

> The high-volume 2016 ransomware family that peaked and burned within
> two years. (Malpedia)

## Overview

- **Aliases:** Locky (Malpedia: win.locky)
- **Category:** Ransomware
- **Platform:** Windows
- **First known appearance:** Early 2016; observed active until end of
  2017
- **Tracking classification:** Reference dossier

## Technical profile

A high-profile ransomware family that encrypts files on the victim
system and demands ransom for their return. Its first version added a
.locky extension to encrypted files; recent versions added .lukitus
(Malpedia).

## Capabilities and behavior

Encryption and ransom demand; the extension rotation (.locky to
.lukitus and other variant tags) marked its rapid versioning.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.locky tag.

## Detection and analysis

Historic family, but old .locky-tagged samples still surface in
bulk-mail archives. See [Cerber](../Cerber/) for its 2016 peer.

## References

1. Malpedia, Locky family page

## Last reviewed

2026-11-28
