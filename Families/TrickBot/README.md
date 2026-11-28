<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# TrickBot

> Financial trojan believed to be a derivative of Dyre, grown into a
> modular framework and Emotet-era distribution staple. (Malpedia, HHS)

## Overview

- **Aliases:** TrickBot, Trickbot (Malpedia: win.trickbot)
- **Category:** Banking trojan / loader framework
- **Platform:** Windows
- **First known appearance:** Detected in the wild October 2016; first
  report 2017 (Malpedia timeline)
- **Tracking classification:** Reference dossier

## Technical profile

Believed to be a Dyre derivative: similar code, web injects and
operational tactics. Modular, with documented modules including VNC and a
Socks5 proxy; C2 over SSL. Infection vector: phishing mail with macro-
enabled Office documents driving a downloader. Spread through Emotet from
Q3/Q4 2018; previously used the Necurs botnet as an install vehicle.

## Capabilities and behavior

Per HHS: steals banking credentials using open redirections and
server-side injects. Module timeline from Malpedia: XMRig miner (January
2018), Bitcoin theft (February 2018), an unfinished ransomware module
(March 2018), Emotet-driven distribution (Q3/Q4 2018).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.trickbot tag.

## Detection and analysis

The Emotet/IcedID/TrickBot triangle dominated late-2010s Windows
intrusions; an Emotet initial compromise frequently delivered TrickBot
(HHS). Detection centers on macro-document delivery chains and the
module architecture; verify module set per sample.

## References

1. Malpedia, TrickBot family page
2. US HHS, TrickBot report (2020-09-01)

## Last reviewed

2026-11-28
