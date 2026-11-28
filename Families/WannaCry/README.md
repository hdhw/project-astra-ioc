<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# WannaCry

> The 2017 self-propagating ransomware worm built on EternalBlue and
> SMBv1. (Malpedia, Mandiant/Google Cloud)

## Overview

- **Aliases:** WannaCry, WCry, WanaCryptor (Malpedia: win.wannacryptor)
- **Category:** Ransomware / worm
- **Platform:** Windows
- **First known appearance:** May 2017 global outbreak (the worm era; the
  family is historical)
- **Tracking classification:** Reference dossier

## Technical profile

Ransomware with a worm component enabled by the EternalBlue exploit:
it uses vulnerabilities in the Windows SMBv1 server to remotely compromise
systems, encrypt files, and spread to other hosts. Systems patched with
MS17-010 are not vulnerable (Malpedia). Per Mandiant's profile, the
malware has two distinct components, one for ransomware functionality and
one for propagation with SMB exploitation capability. The encrypted
`enc_data` payload decrypts to a DLL (MD5
f351e1fcca0c4ea05fc44d15a17f8b36) that is loaded into memory; its
`TaskStart` export is the encryption component.

## Capabilities and behavior

Self-propagation across networks and the public internet plus file
encryption, the combination that made the 2017 outbreak global.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

The decrypted payload DLL MD5 is documented by Mandiant. Feed of record:
abuse.ch MalwareBazaar and ThreatFox for the win.wannacryptor tag.

## Detection and analysis

The enduring lesson is patch discipline: an unpatched SMBv1 host is the
whole attack surface. Legacy unpatched Windows estates still see
EternalBlue-family scanning, so the worm's infrastructure remains worth
blocking even though the outbreak era is over.

## References

1. Malpedia, WannaCryptor family page
2. Mandiant / Google Cloud, WannaCry malware profile (2024-03-25)

## Last reviewed

2026-11-28
