<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Gozi (ISFB / Ursnif)

> A banking-trojan dynasty: the 2010 leak of its source spawned a decade
> of descendants and one of malware tracking's worst name tangles.
> (Malpedia)

## Overview

- **Aliases:** Gozi (Malpedia: win.gozi), Ursnif aka Snifula (common
  classification for Gozi v1.0), Gozi ISFB / ISFB (Malpedia: win.isfb),
  Pandemyia; derivative branches Vawtrak/Neverquest and Gozi Prinimalka
- **Category:** Banking trojan / formgrabber
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

Gozi v1.0 shipped a formgrabber module and is often classified as
Ursnif aka Snifula. In September 2010 the source code of a particular
Gozi CRM dll version leaked, which led to Vawtrak/Neverquest (in
combination with [Pony](../Pony/)) via Gozi Prinimalka (a slightly
modified Gozi v1.0) and Gozi v2.0, also known as 'Gozi ISFB', 'ISFB' or
Pandemyia (Malpedia).

## Capabilities and behavior

The ISFB branch continued as an active banking trojan. A combination of
Gozi ISFB and Nymaim was detected in April 2016 (Malpedia).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.gozi and
win.isfb tags.

## Detection and analysis

Naming hazard, documented by Malpedia itself: many companies started
calling ISFB "Rovnix", so signatures hunting Rovnix sometimes wrongly
labeled other trojans protected by Rovnix (ReactorBot, Rerdom) as
Gozi/ISFB. Verify builder lineage before attributing. See
[Zeus](../Zeus/) and [QakBot](../QakBot/) for the same banking tier.

## References

1. Malpedia, Gozi family page
2. Malpedia, ISFB family page

## Last reviewed

2026-11-28
