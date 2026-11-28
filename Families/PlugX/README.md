<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# PlugX

> RAT family around since 2008 used as a full-control backdoor, one of the
> most widely shared espionage toolkits on record. (RSA via Malpedia)

## Overview

- **Aliases:** PlugX (Malpedia: win.plugx)
- **Category:** RAT / espionage backdoor
- **Platform:** Windows
- **First known appearance:** Around 2008 (RSA, via Malpedia)
- **Attribution:** Shared across many tracked groups per Malpedia: APT22,
  APT26, APT31, APT41, Aurora Panda, Calypso, DragonOK, EMISSARY PANDA,
  Hellsing, Hurricane Panda, Leviathan, Mirage, Mustang Panda,
  NetTraveler, Nightshade Panda, SLIME29, Samurai Panda, Stone Panda, UPS
  and Violin Panda. Shared-toolkit attribution is cluster-level, not
  operator-level.
- **Tracking classification:** Reference dossier

## Technical profile

A backdoor giving full remote control of the victim machine (RSA). It also
logs its events to a text log file on the host, a small but useful forensic
detail. Malpedia hosts family YARA rules (win_plugx_auto, win_plugx_w1/w2).

## Capabilities and behavior

Full machine control as a backdoor; per-variant details vary because the
toolkit has been shared and modified for over a decade.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar win.plugx tag; Malpedia's YARA rules are the
detection base.

## Detection and analysis

The load-bearing caveat: PlugX's wide sharing means attribution to one
actor from the family name alone is unsound. Attribute on the delivery
chain and infrastructure, not the toolkit.

## References

1. Malpedia, PlugX family page (RSA description, actor list, YARA rules)
2. ORKL Threat Intelligence Library, PlugX archive entry (2026-04-06)

## Last reviewed

2026-11-28
