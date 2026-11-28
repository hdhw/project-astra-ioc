<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Tofsee

> Multi-tool botnet known as Gheg: spam sending, credential theft, DDoS
> and cryptomining in one package. (PCrisk via Malpedia)

## Overview

- **Aliases:** Tofsee, Gheg (Malpedia: win.tofsee)
- **Category:** Botnet / multi-purpose trojan
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

A trojan-type program capable of performing DDoS attacks, mining
cryptocurrency, sending emails, stealing various account credentials,
and updating itself; cyber criminals mainly use it as an email-oriented
tool targeting users' email accounts (PCrisk, via Malpedia).

## Capabilities and behavior

The module list is the profile: spam sending at volume, credential
theft, DDoS, and coin mining, with self-update to keep builds current.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.tofsee tag.

## Detection and analysis

A Tofsee hit usually means the host is already inside a spam-delivery
chain; check outbound mail volume before declaring containment. See
[Necurs](../Necurs/) and [Andromeda](../Andromeda/) for the other
botnet-tier families.

## References

1. Malpedia, Tofsee family page (PCrisk summary)

## Last reviewed

2026-11-28
