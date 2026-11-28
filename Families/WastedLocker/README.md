<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# WastedLocker

> Evil Corp's high-value ransomware, replacing BitPaymer from May 2020
> with demands above $10 million. (Malwarebytes)

## Overview

- **Aliases:** WastedLocker (also tracked under Evil Corp aliases
  BitPaymer, IEcrypt, FriedEx)
- **Category:** Ransomware
- **Platform:** Windows
- **First known appearance:** Actively deployed since May 2020
- **Attribution:** Evil Corp, the group behind [Dridex](../Dridex/)
- **Tracking classification:** Reference dossier

## Technical profile

A customized ransomware operated by the Evil Corp gang (Malwarebytes,
2020-07-09). It replaced BitPaymer in the group's operations, though
technically it does not have much in common with BitPaymer. The name
derives from the filename it creates, which includes an abbreviation
of the victim's name and the string "wasted".

## Capabilities and behavior

Evil Corp used WastedLocker to request ransoms in the range of
millions of USD, with some demands above 10 million dollars. The
operators make every effort to go after backups, pressuring victims
toward payment. Unlike contemporaries adding exfiltration and even
auction of stolen data, Evil Corp showed no inclination in that
direction at the time of the Malwarebytes write-up.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; the "<victim>wasted"
filename pattern is a standing static key.

## Detection and analysis

Sanctions context matters here: Evil Corp's sanctioned status makes any
WastedLocker incident a sanctions-compliance problem, not just a
recovery problem. See [Dridex](../Dridex/) for the group's banking
toolset.

## References

1. Malwarebytes Labs, "Threat spotlight: WastedLocker, customized
   ransomware" (2020-07-09)

## Last reviewed

2026-11-28
