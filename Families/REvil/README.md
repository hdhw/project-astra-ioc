<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# REvil

> Ransomware family documented across Windows and ESXi builds, with a
> well-documented config and self-protection routine. (Malpedia)

## Overview

- **Aliases:** REvil, Sodinokibi (Malpedia: win.revil, elf.revil)
- **Category:** Ransomware
- **Platform:** Windows; an ELF build targets VMware ESXi hypervisors
  (Malpedia)
- **Tracking classification:** Reference dossier

## Technical profile

Documented from build analyses on Malpedia: privilege escalation via
CVE-2018-8453 (64-bit only), with a config-gated requirement that a set
"exp" flag makes successful elevation mandatory for full execution.
Target whitelisting uses GetKeyboardLayoutList; Program Files directories
and their "sql" subfolders are hard-coded whitelist entries, with other
folders checked against the config's whitelist. Persistence writes a
hardcoded Run key (SOFTWARE\Microsoft\Windows\CurrentVersion\Run\lNOWZyAWVv
in the analyzed build). On exit, it schedules its own deletion by calling
MoveFileExW with MOVEFILE_DELAY_UNTIL_REBOOT and a NULL destination.
Config also defines the REvil registry root key (SOFTWARE\!test in the
beta) and stores URI-building strings encoded in the binary.

## Capabilities and behavior

File encryption with ransom-note variable placeholders; version churn is
documented (v1.06 updated its string-decoding function specifically to
break existing YARA rules).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

Build hashes are published on the Malpedia page (beta and v1.06 samples,
MD5/SHA1/SHA256 quoted there). Registry keys and the MoveFileExW
self-delete are structural tells. Feed of record: abuse.ch MalwareBazaar
and ThreatFox for the win.revil tag.

## Detection and analysis

The family evolved detection-evasion as a feature (the v1.06 YARA-breaking
string decoder), so rules age fast. The ESXi ELF build matters for
virtualization-heavy estates.

## References

1. Malpedia, REvil family pages (win.revil build analyses, elf.revil)

## Last reviewed

2026-11-28
