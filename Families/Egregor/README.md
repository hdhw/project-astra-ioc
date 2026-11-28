<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Egregor

> Sekhmet's code wearing Maze's business model: the operation that
> picked up Maze's affiliates in September 2020. (Sophos, Unit42)

## Overview

- **Aliases:** Egregor (variant of the Sekhmet ransomware family)
- **Category:** Ransomware, suspected RaaS
- **Platform:** Windows
- **First known appearance:** Observed since at least September 2020,
  coinciding with Maze's shutdown announcement
- **Tracking classification:** Reference dossier

## Technical profile

Unit 42 identifies Egregor as a variant of the Sekhmet ransomware
family, observed since at least September 2020, around the time Maze
operators announced shutting down operations. Sophos agrees the code is
not a derivative of Maze's malware but a variant of Sekhmet, whose own
"Sekhmet Leaks" site went down just as the Egregor site launched.
Egregor operations mimic Maze's, leading researchers to conclude the
Maze operators simply developed a new ransomware to move their
objectives forward. The payload is not an executable but a DLL run
with rundll32.exe, and it only executes with the expected command-line
key, "-passegregor10".

## Capabilities and behavior

Like Maze, Egregor uses ChaCha and RSA to encrypt victims' files, and
is suspected to run as ransomware-as-a-service dependent on affiliates.
It changes file extensions to a random character set and drops the
ransom note "RECOVER-FILES.txt" in every folder containing encrypted
files. Intrusions observed by Sophos used Cobalt Strike, SystemBC and
the C:\perflogs directory (matching Ryuk behavior they had seen in
September 2020); after exfiltrating data the attackers launch the
ransomware, sometimes by script, sometimes as a scheduled Windows task.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; the "-passegregor10"
launch argument and RECOVER-FILES.txt note are durable triage keys.

## Detection and analysis

The Maze-to-Egregor handoff is the case study in RaaS rebranding:
track crews across names, not names across samples. See
[Maze](../Maze/) for the predecessor and [REvil](../REvil/) for the
same era.

## References

1. Sophos, "Egregor ransomware: Maze's heir apparent" (2020-12-08)
2. Unit42, "Threat Assessment: Egregor Ransomware"

## Last reviewed

2026-11-28
