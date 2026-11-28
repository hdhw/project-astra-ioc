<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Pony

> Assembly-written password stealer from 2011, famous for decrypting
> credentials from more than a hundred applications. (Malpedia, Orlando)

## Overview

- **Aliases:** Pony, Pony Stealer, PonyLoader (Malpedia: win.pony)
- **Category:** Infostealer / credential dumper
- **Platform:** Windows
- **First known appearance:** First emerged 2011 (Orlando analysis)
- **Tracking classification:** Reference dossier

## Technical profile

Fully written in assembly, deliberately single-purpose: "it does only one
thing, and it does it with as much care as possible" (Orlando). Often
bound to other malware (a RAT or a miner) to maximize campaign profit,
but a powerful stealer alone.

## Capabilities and behavior

Per KnowBe4 via Malpedia: decrypts or unlocks passwords for over 110
different applications, including VPN, FTP, email, instant messaging and
web browsers, and turns the infected device into a botnet node. Later
generations focused on cryptocurrency theft (Orlando). Andromeda-era
buyers subscribed to Pony as MaaS (see [Andromeda](../Andromeda/)).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar for the win.pony tag.

## Detection and analysis

The family is historical but its credential-dump trick (decrypting
locally stored passwords) is the ancestor of every modern stealer's
browser-wallet module. Assembly provenance means small binaries and
fewer strings than .NET-era stealers.

## References

1. Malpedia, Pony family page (KnowBe4 summary)
2. Guillaume Orlando, Pony malware analysis (2019-10-21)

## Last reviewed

2026-11-28
