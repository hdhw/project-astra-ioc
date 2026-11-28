<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Maze

> The 2019-2020 ransomware operation that popularized public data leaks,
> retired in November 2020 as its affiliates moved to Egregor.
> (Malpedia, Malwarebytes)

## Overview

- **Aliases:** Maze (Malpedia: win.maze)
- **Category:** Ransomware
- **Platform:** Windows
- **First known appearance:** Active 2019-2020; operators announced
  retirement November 2020
- **Tracking classification:** Reference dossier

## Technical profile

Maze encrypts files and renders them inaccessible while appending a
custom extension containing part of the victim's ID, with a few
different randomly generated extensions; the ransom note lands in both
a text file and an HTM file (Malpedia). The code is highly complicated
and obfuscated, defeating signature-based detection.

## Capabilities and behavior

Malwarebytes reported on November 3, 2020 that the operators had
announced their retirement, a move researchers suspected followed many
affiliates defecting to the Egregor family (aka Ransom.Sekhmet);
BleepingComputer had reported the gang stopped seeking and encrypting
new victims sometime in September 2020. The retirement statement
famously denied the existence of a "Maze cartel" as a journalist
invention.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.maze tag.

## Detection and analysis

Dormant since 2020, but Maze's leak-site extortion model is the direct
ancestor of every double-extortion crew in this catalog, and victim
records from its era still surface in leak archives. See
[Egregor-era peers](../REvil/) and [Conti](../Conti/) for what its
affiliates did next.

## References

1. Malpedia, Maze family page
2. Malwarebytes Labs, "Maze ransomware gang announces retirement"
   (2020-11-03)

## Last reviewed

2026-11-28
