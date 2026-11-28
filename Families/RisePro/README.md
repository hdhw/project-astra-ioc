<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# RisePro

> Stealer distributed through downloaders such as PrivateLoader, first
> seen December 2022. (Malpedia, ANY.RUN)

## Overview

- **Aliases:** RisePro (Malpedia: win.risepro)
- **Category:** Infostealer
- **Platform:** Windows
- **First known appearance:** December 1, 2022 (ANY.RUN); ex-USSR origin
  per ANY.RUN's metadata
- **Tracking classification:** Reference dossier

## Technical profile

Spread through downloaders, notably win.privateloader (Malpedia). Also
documented arriving behind malicious Office macros in sandbox chains
(ANY.RUN: a WINWORD process downloading and executing the stealer).

## Capabilities and behavior

Steals credit card information, passwords, personal data and cryptocurrency
wallets (Malpedia, ANY.RUN). Per ANY.RUN's delivery comparison, RisePro is
among the popular infostealers distributed via phishing email (alongside
FormBook), unlike gamer-software-tier stealers such as BlankGrabber.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.risepro tag.

## Detection and analysis

The PrivateLoader pairing is the delivery anchor: a loader download
followed by the stealer in the same chain. Verify loader presence before
attributing a bare stealer sample.

## References

1. Malpedia, RisePro family page
2. ANY.RUN, RisePro malware overview (2024-01-18)

## Last reviewed

2026-11-28
