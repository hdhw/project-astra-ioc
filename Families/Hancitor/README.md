<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Hancitor

> aka Chanitor: the malspam macro loader that fed [Zloader](../Zloader/)
> for two years. (Malpedia)

## Overview

- **Aliases:** Hancitor, Chanitor (Malpedia: win.hancitor)
- **Category:** Loader
- **Platform:** Windows
- **First known appearance:** Emerged 2013
- **Tracking classification:** Reference dossier

## Technical profile

Emerged in 2013 and spread via social engineering techniques, mainly
through phishing emails with embedded malicious links and weaponized
Microsoft Office documents containing malicious macros (Malpedia).

## Capabilities and behavior

A downloader in the malspam tier; the ANY.RUN [Zloader](../Zloader/)
analysis records that Hancitor (TA511) worked with Zloader for almost
two years before jumping to Panda Banker.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.hancitor tag.

## Detection and analysis

Macro-document loaders age but never fully leave; the Hancitor pattern
-doc, macro, link-based C2 check, payload fetch - is the template many
current loaders still follow. See [SquirrelWaffle](../SquirrelWaffle/)
and [SmokeLoader](../SmokeLoader/) for the loader tier.

## References

1. Malpedia, Hancitor family page

## Last reviewed

2026-11-28
