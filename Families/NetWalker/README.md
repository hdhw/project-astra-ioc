<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# NetWalker

> RaaS from August 2019, born as "Mailto", whose leak site was seized
> in early 2021. (Unit42)

## Overview

- **Aliases:** NetWalker, originally Mailto (.mailto extension)
- **Category:** Ransomware, RaaS
- **Platform:** Windows
- **First known appearance:** First observed August 2019
- **Attribution:** Circus Spider group, believed of Russian origin
- **Tracking classification:** Reference dossier

## Technical profile

NetWalker was first observed in August 2019 and was originally called
Mailto because encrypted files received a .mailto extension; analysis
of a decryption tool provided by its developers after payment revealed
the true name (Unit42). In March 2020 it shifted to a
ransomware-as-a-service model, with the Circus Spider group recruiting
affiliates responsible for propagating the malware in exchange for a
percentage of each ransom.

## Capabilities and behavior

A considerable threat to corporate victims in particular: it not only
encrypts data but threatens to publicly release sensitive data stolen
during encryption (Unit42). In early 2021, authorities conducted a
takedown that included an arrest, confiscation of funds and seizure of
the leak website where victims' data was uploaded pending full
release.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.netwalker
tag.

## Detection and analysis

The Mailto/NetWalker naming split is a classic triage trap: .mailto
extension sightings and "NetWalker" detections refer to the same
family. See [REvil](../REvil/) and [Egregor](../Egregor/) for the
same RaaS generation.

## References

1. Unit42, "Ransomware Threat Assessments: A Companion to the 2021
   Unit 42 Ransomware Threat Report" (NetWalker assessment)

## Last reviewed

2026-11-28
