<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# SmokeLoader

> Generic modular backdoor whose capabilities depend on the modules packed
> into each build, broadly associated with criminal activity. (Malpedia)

## Overview

- **Aliases:** SmokeLoader (Malpedia: win.smokeloader)
- **Category:** Loader / backdoor
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

Modular: each build carries a different module set, so capabilities differ
per sample. Delivered in a variety of ways; no single delivery channel is
documented across sources reviewed this pass.

## Capabilities and behavior

Generic backdoor behavior driven by its modules. A signature trick per
Malpedia: it frequently hides its C2 activity by generating requests to
legitimate sites such as microsoft.com, bing.com and adobe.com, so noise
traffic to major domains is part of its cover. Notably, the 8Base group ran
a customized Phobos ransomware with SmokeLoader (Malpedia), which makes this
family a delivery-tier cross-link to the Ransomware/Phobos dossier.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values or C2 hosts verified from the sources reviewed this pass.
Live feed of record: abuse.ch MalwareBazaar and ThreatFox for the
win.smokeloader tag.

## Detection and analysis

The legitimate-site traffic cover is the behavioral tell worth hunting:
module downloads dressed as requests to microsoft.com, bing.com, adobe.com.
Modular builds make YARA rules per-version; verify build generation before
comparing rules.

## References

1. Malpedia, SmokeLoader family page
2. Malpedia, 8Base family page (Phobos + SmokeLoader pairing)

## Last reviewed

2026-11-28
