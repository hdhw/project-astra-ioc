<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# SnakeKeylogger

> .NET keylogger/stealer active since late 2020, a fixture of commodity
> phishing delivery chains. (Mallory, Derp)

## Overview

- **Aliases:** SnakeKeylogger, 404 Keylogger; VipKeylogger appears as a
  variant (Derp)
- **Category:** Keylogger / infostealer
- **Platform:** Windows (.NET)
- **First known appearance:** Active since at least late 2020
- **Tracking classification:** Reference dossier

## Technical profile

Steals browser-stored data and system information with keylogging
functionality (Derp). Delivered by third-party loaders and crypters
including RelicRace/RelicSource, QuirkyLoader, Cruciferra and the
PureCrypter malware-as-a-service loader, and observed alongside Agent
Tesla, FormBook, Remcos, XWorm and RedLine (Mallory). One documented
campaign used an OLE object with shellcode exploiting the CVE-2017-11882
Equation Editor vulnerability.

## Capabilities and behavior

Per Mallory: keylogging, clipboard capture, screenshot collection, and
theft of saved credentials from web browsers, email clients, FTP clients
and messaging applications. No specific threat-actor attribution is
established.

## MITRE ATT&CK

Derp's profile lists a technique set including T1056.001 (Keylogging),
T1115 (Clipboard Data), T1113 (Screen Capture), T1555 (Credentials from
Password Stores) and T1048/T1567 (exfiltration over alternative
protocol / web service); the full mapping lives on that page.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.snakekeylogger
tag; Derp maintains a 7-day C2 tracker.

## Detection and analysis

The loader/crypter ecosystem is the delivery story: a Snake hit usually
means a loader hit too. See [AgentTesla](../AgentTesla/),
[FormBook](../FormBook/), [Remcos](../Remcos/) and
[XWorm](../XWorm/). VipKeylogger samples should be triaged as
Snake-family variants per Derp's comparison.

## References

1. Mallory, Snake Keylogger profile (2026-08-15)
2. Derp, SnakeKeylogger malware profile and 7-day C2 tracker

## Last reviewed

2026-11-28
