<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# GandCrab

> Loud, fast-iterating RaaS from January 2018 whose developers
> rebranded as REvil in 2019. (Malpedia, Adaptive Security)

## Overview

- **Aliases:** GandCrab (Malpedia: win.gandcrab)
- **Category:** Ransomware, RaaS
- **Platform:** Windows
- **First known appearance:** Emerged January 28, 2018; operators
  announced shutdown May 31, 2019
- **Tracking classification:** Reference dossier

## Technical profile

A ransomware-as-a-service operation managed by a confident, vocal
criminal organization running a rapidly evolving campaign with
aggressive marketing and constant affiliate recruitment (Malpedia).
The core team ran the payment portal, version releases and affiliate
program, while affiliates chose targets and delivery methods;
recruitment ran openly on the Russian-language forums Exploit.in and
XSS (Adaptive Security).

## Capabilities and behavior

Estimated to have affected more than 1.5 million machines (BBC, via
Adaptive Security). On May 31, 2019 the operators announced the end of
operations on a dark web forum citing staggering profit figures; the
original infrastructure has been dead since. Free decryption tools
exist through the No More Ransom portal for versions 1, 4 and 5.0.1
through 5.2; no free tool has ever been released for versions 2 and 3.
Researchers concluded the developers rebranded as
[REvil](../REvil/) (Sodinokibi), first seen April 17, 2019, weeks
before the retirement announcement. Germany's Federal Criminal Police
have named both alleged leaders, who remain at large.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.gandcrab tag;
check the victim's version before promising decryption (see above).

## Detection and analysis

Version-dependent decryptability is the operative fact for incident
response. See [REvil](../REvil/) for the successor and
[Maze](../Maze/) for the same double-extortion era.

## References

1. Malpedia, GandCrab family page
2. Adaptive Security, "GandCrab Ransomware: Full Timeline, Decryption,
   and Attribution" (2026-08-24)

## Last reviewed

2026-11-28
