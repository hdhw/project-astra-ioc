<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Triada

> The Android trojan that went from rooting devices to being
> pre-installed in budget-phone firmware. (Kaspersky, Google PHA)

## Overview

- **Aliases:** Triada (Malpedia: apk.triada)
- **Category:** Android trojan, supply chain
- **Platform:** Android
- **First known appearance:** First identified by Kaspersky in 2016
- **Tracking classification:** Reference dossier

## Technical profile

A system-level Android trojan that evolved from a sophisticated rooting
malware into a supply-chain threat pre-installed in the firmware of
budget Android devices. It was the first malware observed injecting
code into the Android Zygote process, the parent from which every
application forks; early builds gained root through known exploits and
persisted across all applications via that injection. In June 2019,
Google's Android security team ("PHA Family Highlights: Triada")
confirmed a third-party vendor, Yehuo/Blazefire, injected Triada into
system images during manufacturing.

## Capabilities and behavior

Malpedia describes it as an Android RAT compromising devices to steal
confidential and sensitive information, credit card numbers, passwords
and bank account information, and providing a backdoor to enlist the
device in a botnet. Its original monetization centered on intercepting
and modifying outgoing SMS messages for premium-SMS fraud and
redirecting in-app purchase payments to attacker-controlled accounts.
By 2017 the delivery model had changed entirely: rather than tricking
users into installing an app, the malware is present at first power-on.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the apk.triada tag.

## Detection and analysis

The firmware supply chain is the differentiator: infection predates any
user action, so "did the user install anything" triage does not apply.
See [Anatsa](../Anatsa/) and [Joker](../Joker/) for the user-installed
commodity tier.

## References

1. Malpedia, Triada family page
2. Google Android Security, "PHA Family Highlights: Triada"
   (2019-06), via the Zahidaw AWAKE family write-up

## Last reviewed

2026-11-28
