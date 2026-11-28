<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Conti

> Wizard Spider's ransomware platform from December 2019, undone by its
> own leaked chats and source code in 2022. (Wikipedia, Malpedia)

## Overview

- **Aliases:** Conti (Malpedia: win.conti)
- **Category:** Ransomware, RaaS
- **Platform:** Windows
- **First known appearance:** Developed and first used by the Russia-based
  Wizard Spider group in December 2019 (Wikipedia); first observed 2020
  (Malpedia)
- **Status:** Dissolved in the weeks after the 2022 leak
- **Tracking classification:** Reference dossier

## Technical profile

Uses its own AES-256 implementation with up to 32 individual logical
threads, making it much faster than most ransomware (Wikipedia). The
RaaS structure differed from the typical affiliate model: core team
members managed the malware itself while recruited affiliates handled
network exploitation and device encryption, per the leaked playbook.

## Capabilities and behavior

Fast encryption and lateral spread made it extremely damaging; a leak
site for stolen documents ran from 2020. Roots tie deeply to the TrickBot
ecosystem and Ryuk: analysts identify Conti as a technical evolution of
Ryuk with similar obfuscation but a faster, multi-threaded engine. During
the 2022 invasion of Ukraine the group announced support for Russia, and
an anonymous supporter of Ukraine leaked roughly 60,000 internal chat
messages along with source code and other files; the group dissolved
within weeks. The US government offered a reward of up to $10 million in
May 2022. Kovalev has been indicted by both the US Treasury and the UK
government over alleged involvement in TrickBot, Ryuk, Conti and Dyre
operations. See [Ryuk](../Ryuk/), [TrickBot](../TrickBot/) and
[IcedID](../IcedID/).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.conti tag.

## Detection and analysis

The leak makes Conti the best-documented ransomware operation ever: the
playbooks, chat logs and source code remain standard reading for
understanding ransomware affiliate operations. Former members' later
activity is tracked under successor names; attribute those on evidence,
not on the Conti label.

## References

1. Wikipedia, Conti (ransomware)
2. Malpedia, Conti family page

## Last reviewed

2026-11-28
