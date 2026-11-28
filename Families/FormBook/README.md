<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# FormBook

> Long-running Windows infostealer, also distributed under the rebrand
> XLoader, which extends the family to macOS. (Malpedia)

## Overview

- **Aliases:** XLoader (macOS-capable rebrand), Babushka Crypter (original
  crypter name, per Insidemalware)
- **Category:** Infostealer / form-grabber
- **Platform:** Windows; XLoader adds macOS
- **Tracking classification:** Reference dossier

## Technical profile

Notable structural tell per Malpedia: the family ships with its own crypter,
"RunPE", whose behavioral patterns are themselves detectable. Magic values
distinguish the generations: FormBook-NG builds carry `FBNG`; XLoader
carries `XLNG`, which is platform-independent. Do not confuse the XLoader
stealer rebrand with the unrelated Android/iOS families tagged
`apk.xloader` / `ios.xloader`.

## Capabilities and behavior

Form-grabbing and credential theft; distributed heavily via phishing email
(any.RUN's overview ranks it among the phishing-delivered stealers, alongside
RisePro). No persistence pattern verified from the sources reviewed this
pass.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Structural
indicators: the `FBNG` / `XLNG` magic values. Live feed of record: abuse.ch
MalwareBazaar and ThreatFox for the win.formbook tag.

## Detection and analysis

The RunPE crypter's behavior (process hollowing-style execution) is the
documented detection opportunity. Magic-value checks catch the NG
generations cheaply.

## References

1. Malpedia, Formbook family page
2. Malpedia, Xloader family page (rebrand relationship, magic values)
3. ANY.RUN, Blank Grabber overview (delivery comparison)

## Last reviewed

2026-11-28
