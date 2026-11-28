<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# DarkGate

> Delphi loader from 2018 that runs its tradecraft through AutoIt
> scripts and carries its own HVNC. (Malpedia, ANY.RUN)

## Overview

- **Aliases:** DarkGate (Malpedia: win.darkgate)
- **Category:** Loader with RAT functionality
- **Platform:** Windows (Delphi, AutoIt)
- **First known appearance:** First documented 2018 (Malpedia)
- **Tracking classification:** Reference dossier

## Technical profile

A commodity loader first detected in 2018 and under continuous heavy
development since (ANY.RUN). Written in Delphi, it is known for using
legitimate AutoIt files and typically running multiple AutoIt scripts in
its infection process. It can perform process hollowing into processes
such as TabTip32, BraveUpdate, MicrosoftEdgeUpdate, ielowutil or
GoogleUpdate, and persists via a Startup-folder shortcut or a registry
setting change (ANY.RUN).

## Capabilities and behavior

Functionality ranges from keylogging to cryptocurrency mining
(ANY.RUN). Malpedia adds: download and execution of files to memory, a
Hidden VNC (HVNC) module, information stealing and privilege
escalation.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.darkgate tag.

## Detection and analysis

The AutoIt-heavy delivery chain and hollowing into browser-update
processes are the signatures to anchor on. See [XWorm](../XWorm/) and
[NetSupport](../NetSupport/) for other commodity remote-access families
it is often compared with.

## References

1. Malpedia, DarkGate family page
2. ANY.RUN malware trends, DarkGate (2026-09-01)

## Last reviewed

2026-11-28
