<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# MetaStealer

> RedLine-derived MaaS stealer from 2022, later split into a Windows line
> and a Go-built macOS line aimed at business users. (KELA, Derp)

## Overview

- **Aliases:** MetaStealer, META (Malpedia: win.metastealer)
- **Category:** Infostealer, MaaS
- **Platform:** Windows; a distinct macOS variant built in Go
- **First known appearance:** March 7, 2022, announced by actor _META_
  (KELA)
- **Attribution:** Malpedia lists UNC5537 as an actor
- **Tracking classification:** Reference dossier

## Technical profile

Announced for sale at USD 125 per month or USD 1000 for unlimited use,
with the seller claiming the same functionality, code and panel as the
RedLine stealer plus improvements (KELA). It emerged in 2022, initially
advertised as a RedLine derivative and positioned to fill the gap after
[Raccoon](../Raccoon/) Stealer suspended operations (Derp). Derp also
documents a new wordlist-based DGA for the family.

The macOS line, tracked from 2023, targets business users rather than
cracked-software seekers. It ships in malicious DMG files and
password-protected ZIP-to-DMG chains using business-themed social
engineering: fake client interactions, project briefs, presentations,
Adobe-themed and TradingView-themed files. The payload is packaged as
minimal macOS application bundles holding heavily obfuscated Go-based
Intel x86_64 Mach-O binaries (Derp).

## Capabilities and behavior

Delivery spans spam campaigns, Google Ads malvertising impersonating
Mozilla Thunderbird and Microsoft Teams, tax-themed campaigns,
Roblox-themed lures, and a Huntress-observed fake AnyDesk installer
chain that used a bogus Cloudflare Turnstile page, Windows search-ms
protocol abuse, an attacker-controlled SMB share and an MSI disguised
as a PDF (Derp).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.metastealer
tag; Derp maintains a 7-day C2 tracker.

## Detection and analysis

DGA domains mean blocklists age fast; pivot on the loader chains instead
(fake AnyDesk installs, malvertising landing pages). See
[RedLine](../RedLine/) for the parent lineage.

## References

1. Malpedia, MetaStealer family page (KELA summary)
2. Derp, MetaStealer malware profile and 7-day C2 tracker

## Last reviewed

2026-11-28
