<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# FluBot

> Self-spreading Android banking malware that rode fake parcel SMS links
> until Europol pulled its infrastructure offline. (Malpedia, NCC Group)

## Overview

- **Aliases:** FluBot, Flubot (Malpedia: apk.flubot); first publicly
  documented as "Cabassous" by ThreatFabric
- **Category:** Android banking malware, smishing worm
- **Platform:** Android
- **First known appearance:** Active from late 2020; infrastructure
  taken down June 2022 (NCC Group)
- **Tracking classification:** Reference dossier

## Technical profile

A banking malware that originally targeted Spain and, from the first
quarter of 2021, spread to many other European countries and Japan
(PRODAFT via Malpedia). It uses a DGA for its command-and-control and
relies on both DNS and DNS-over-HTTPS for name resolution.

## Capabilities and behavior

Initial campaigns distributed the payload through fake FedEx and Correos
parcel-tracking SMS messages that lured users to fake download sites
(NCC Group). Its most-used features were web injections against banking
and cryptocurrency platform credentials and SMS-sending for
self-propagation. An USSD feature (RUN_USSD command) was added between
versions 1.2 and 1.7 but saw little use. On June 1 (2022), Europol
announced the takedown of FluBot's infrastructure with police
cooperation from multiple countries.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the apk.flubot tag.

## Detection and analysis

The family is dormant post-takedown but its smishing-worm pattern is the
template later loaders copied. See [Anatsa](../Anatsa/) for the current
Android banking generation.

## References

1. Malpedia, FluBot family page (PRODAFT summary)
2. NCC Group research, "Flubot: the evolution of a notorious Android
   Banking Malware"

## Last reviewed

2026-11-28
