<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# XLoader

> Formbook's rebrand, which crossed to macOS and kept its place on the
> top-prevalence lists. (Malpedia, Check Point)

## Overview

- **Aliases:** XLoader, Xloader (Malpedia: osx.xloader); rebranding of
  Formbook. Not to be confused with apk.xloader or ios.xloader
- **Category:** Infostealer, MaaS
- **Platform:** Windows and macOS
- **First known appearance:** Earliest Formbook beta offered for sale
  on an underground forum February 13, 2016 (Check Point); macOS
  migration reported 2021
- **Tracking classification:** Reference dossier

## Technical profile

XLoader is a rebranding of the Formbook malware (mainly a stealer),
available for macOS as well; Formbook carries the "magic" value FBNG
(FormBook-NG) while XLoader carries XLNG (XLoader-NG), a value that is
platform-independent (Malpedia). Check Point reports Formbook affected
4% of organizations worldwide and sat in the top 3 most prevalent
malware in December 2020, before receiving "a second birth" as XLoader,
migrating to macOS and operating on both platforms.

## Capabilities and behavior

Keystroke and credential stealing in the Formbook lineage; Check
Point's series covers the macOS internals of the family.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; the XLNG magic value is a
platform-independent static key worth a YARA rule.

## Detection and analysis

Triage note: Formbook samples and XLoader samples are the same product
family at different eras, so correlate detections across both names.
See [FormBook](../FormBook/) for the Windows-era dossier and
[Atomic](../Atomic/) for the current macOS stealer wave.

## References

1. Malpedia, Xloader family page
2. Check Point Research, "Top prevalent malware with a thousand
   campaigns migrates to macOS" (2021)

## Last reviewed

2026-11-28
