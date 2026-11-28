<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# FlawedAmmyy

> A RAT built from leaked Ammyy Admin source code, fielded by criminal
> gang TA505 from early 2016. (Malpedia, MITRE ATT&CK)

## Overview

- **Aliases:** FlawedAmmyy (Malpedia: win.flawedammyy; MITRE ATT&CK
  S0381)
- **Category:** RAT (built from leaked legitimate software source)
- **Platform:** Windows
- **First known appearance:** First seen early 2016 (MITRE ATT&CK)
- **Attribution:** Criminal gang TA505 (Malpedia)
- **Tracking classification:** Reference dossier

## Technical profile

The code for FlawedAmmyy was based on leaked source code for a version
of Ammyy Admin, a remote access software; Proofpoint documented the
leaked-source-to-malware conversion in March 2018 (MITRE ATT&CK).
Malpedia describes it as a well-known remote access tool attributed to
TA505 and used to take control of target machines, its name nodding to
the strong link with the leaked Ammyy Admin source it inherited its
main structure from.

## Capabilities and behavior

Remote control of compromised machines in the TA505 criminal toolset;
see the MITRE S0381 page for the technique-level breakdown.

## MITRE ATT&CK

MITRE ATT&CK tracks FlawedAmmyy as software S0381; see that page for
the live technique mapping.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.flawedammyy
tag.

## Detection and analysis

Leaked legitimate source code as malware stock is the pattern to
remember: the same flow produced other Ammyy-derived tools. Compare
with [NetSupport](../NetSupport/) (abused product, not leaked source)
and [WarzoneRAT](../WarzoneRAT/) for the criminal RAT tier.

## References

1. Malpedia, FlawedAmmyy family page
2. MITRE ATT&CK, FlawedAmmyy software S0381 (citing Proofpoint,
   2018-03-07)

## Last reviewed

2026-11-28
