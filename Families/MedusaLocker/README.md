<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# MedusaLocker

> Long-running RaaS ransomware that rides weak RDP, keeps the system
> bootable, and is not the same family as Medusa. (CISA AA22-181A,
> Malpedia)

## Overview

- **Aliases:** MedusaLocker (Malpedia: win.medusalocker); variant
  BabyLockerKZ (Talos, October 2024)
- **Category:** Ransomware, RaaS
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

A Windows ransomware that runs tasks to prepare the target system for
encryption and deliberately avoids executable files, probably to keep
the system usable for paying the ransom (Malpedia). It uses a
combination of AES and RSA-2048 and has appended extensions including
.encrypted, .bomber, .boroff, .breakingbad, .locker16, .newlock,
.nlocker and .skynet. Per the FBI, CISA, Treasury and FinCEN joint
advisory AA22-181A, it appears to operate as ransomware-as-a-service,
with affiliates receiving 55 to 60 percent of each ransom (Brandefense
summary of the advisory).

## Capabilities and behavior

Affiliates usually enter through vulnerable or weakly protected RDP,
also using phishing and spam emails. The malware stops security tools,
deletes shadow copies and backups, then encrypts files with AES-256
protected by an RSA-2048 key, demanding payment in Bitcoin (CISA via
Brandefense). US agencies observed MedusaLocker actors as recently as
May 2022; advisory indicators were last seen between November 2019 and
November 2021. Talos tied the BabyLockerKZ variant to an actor that
often compromised more than 100 organizations a month, first in Europe
and later Latin America.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.medusalocker
tag; the extension list above is a cheap static triage key.

## Detection and analysis

Naming hazard: CISA's Medusa advisory quotes the FBI stating the
Medusa ransomware variant is unrelated to MedusaLocker (and to the
Medusa mobile malware); they have different histories, tools and
indicators. See [Phobos](../Phobos/) for the other RDP-delivered
ransomware tier.

## References

1. Malpedia, MedusaLocker family page
2. Brandefense Odin Research, "What Is MedusaLocker Ransomware?"
   (2026-11-22, summarizing CISA AA22-181A)

## Last reviewed

2026-11-28
