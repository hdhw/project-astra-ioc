<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Cerber

> The 2016 RaaS giant: millions of infections at a $500-$1,000 price
> point. (Data Stack Hub)

## Overview

- **Aliases:** Cerber
- **Category:** Ransomware, RaaS
- **Platform:** Windows
- **First known appearance:** Early 2016
- **Tracking classification:** Reference dossier

## Technical profile

One of the most notorious and widespread ransomware families of 2016,
targeting both individuals and businesses globally. Its operators used
the ransomware-as-a-service model: affiliates distributed the malware
in exchange for a share of profits while core operators managed the
ransomware and collected payments (Data Stack Hub, 2024-10-25).

## Capabilities and behavior

Infections are estimated in the millions, with ransom demands
typically USD 500 to 1,000 in Bitcoin. By 2017 Cerber had become one
of the most prevalent ransomware families, though activity has since
decreased as other strains took its place. It was linked to numerous
attacks worldwide, including US healthcare providers in 2016 and 2017,
where it encrypted patient records and disrupted operations.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.cerber tag.

## Detection and analysis

A cautionary tale on volume-tier RaaS: mass distribution at low
ransom. See [GandCrab](../GandCrab/) for the successor generation of
that model.

## References

1. Data Stack Hub, "Cerber Ransomware: A Persistent Global Threat"
   (2024-10-25)

## Last reviewed

2026-11-28
