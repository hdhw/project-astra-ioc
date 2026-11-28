<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# NetSupport (RAT)

> A legitimate remote-support tool from 1989 that criminals hijacked into
> a full remote-access trojan. (Malpedia, ANY.RUN)

## Overview

- **Aliases:** NetSupport RAT, NetSupportManager RAT (Malpedia:
  win.netsupportmanager_rat)
- **Category:** RAT (abused legitimate software)
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

NetSupport Manager, developed in 1989, is a legitimate remote
administration tool for technical support: file transfers, support chat,
inventory management and remote access (ANY.RUN). Cybercriminals
repurposed it as a RAT. Delivery commonly runs through phishing emails
with malicious links or attachments (PDFs, LNK files) and malvertising
that redirects to fake update/download pages. Builds often obfuscate and
name their processes to resemble legitimate Windows services.

## Capabilities and behavior

Once installed, the abused build grants extensive control: remote
desktop control with real-time monitoring and manipulation of the
victim's screen. NetSupport sits in the broader late-2010s trend of
abusing legitimate remote-access tools, alongside TeamViewer and
AnyDesk.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the
win.netsupportmanager_rat tag.

## Detection and analysis

Detection pivots on abuse patterns rather than the product itself:
masqueraded process names, unexpected copies of client32.exe-style
components, and fake-update page infrastructure. Compare with
[WarzoneRAT](../WarzoneRAT/) and [AsyncRAT](../AsyncRAT/) for other
commodity remote-access families.

## References

1. Malpedia, NetSupportManager RAT family page
2. ANY.RUN malware trends, NetSupport RAT (2025-07-28)

## Last reviewed

2026-11-28
