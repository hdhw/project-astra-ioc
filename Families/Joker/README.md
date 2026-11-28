<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Joker

> Long-running Android subscription fraud family that keeps slipping
> through Google Play vetting. (Malpedia, iTechGuides)

## Overview

- **Aliases:** Joker (Malpedia: apk.joker); consumer write-ups call it
  the "Joker virus", a name tied to the Bread malware family
- **Category:** Android subscription fraud / fleeceware dropper
- **Platform:** Android
- **First known appearance:** Activity reported since approximately
  2017 (iTechGuides)
- **Tracking classification:** Reference dossier

## Technical profile

One of the most well-known Android malware families, distinguished by
how persistently it takes advantage of Google's official app store:
sample signatures trail behind frequently updated code, execution
processes and payload-retrieval techniques (Malpedia). It has appeared
in both Google Play apps and sideloaded or third-party APKs, so a Play
listing reduces risk but does not prove an app is safe (iTechGuides).

## Capabilities and behavior

Commonly targets SMS messages, notifications, device information,
advertising interactions, and premium subscriptions or other
mobile-billing activity (iTechGuides). Recovery guidance for affected
users: deleting the suspicious app is only part of it; contact the
carrier, review Google Play and financial accounts, change potentially
exposed passwords and preserve evidence.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the apk.joker tag.

## Detection and analysis

The family is a moving target precisely because it re-signs and re-codes
constantly; YARA hunting should anchor on behavior (billing-fraud APIs,
payload fetch patterns) rather than static strings. See
[Anatsa](../Anatsa/) for the Play Store dropper pattern and
[FluBot](../FluBot/) for the older Android banking generation.

## References

1. Malpedia, Joker family page
2. iTechGuides, "The Joker virus explained" (2026-08-18)

## Last reviewed

2026-11-28
