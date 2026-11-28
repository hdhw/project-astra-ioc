<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Anatsa (TeaBot)

> Android banking trojan riding decoy Google Play apps, targeting 650+
> financial institutions. (Malpedia, Zscaler ThreatLabz)

## Overview

- **Aliases:** Anatsa (Malpedia: apk.anatsa), aka ReBot, TeaBot, Toddler
- **Category:** Android banking malware, Play Store dropper
- **Platform:** Android
- **Tracking classification:** Reference dossier

## Technical profile

A known Android banking malware targeting applications from over 650
financial institutions, primarily in Europe (Zscaler ThreatLabz,
2026-04-16). Distribution runs through the official Google Play Store:
decoy applications such as PDF readers, QR code readers, file managers,
editors and translators act as loaders, and the second-stage payload is
disguised as a legitimate application update. Evasions include checks
for virtual environments and emulators and deliberately corrupting the
APK's ZIP headers (malformed archives) to hinder static analysis.

## Capabilities and behavior

Once installed, Anatsa requests accessibility permissions; if granted,
the malware automatically enables all permissions specified in its
manifest. ThreatLabz observed it adding support for more than 150 new
financial applications to target, alongside a broader Play Store sweep
that reported 77 malicious apps from various families to Google,
accounting for over 19 million installs.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the apk.anatsa tag.

## Detection and analysis

Static analysis of suspected droppers should expect malformed ZIP
headers: recover the APK before judging it. The Play Store dropper
pattern also appears across other families ThreatLabz tracks (Joker,
Harly). See [FluBot](../FluBot/) for the prior Android banking
generation.

## References

1. Malpedia, Anatsa family page
2. Zscaler ThreatLabz, "Android document readers and deception: tracking
   the latest updates to Anatsa" (2026-04-16)
3. Zscaler ThreatLabz, "Technical analysis of Anatsa campaigns" (2026-04-16)

## Last reviewed

2026-11-28
