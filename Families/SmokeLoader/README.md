<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# SmokeLoader

> Download-and-execute backdoor from 2011 that grew its own module
> framework and loves talking to microsoft.com it never needs. (Zscaler,
> Malpedia)

## Overview

- **Aliases:** SmokeLoader, Smoke (Malpedia: win.smokeloader)
- **Category:** Loader / modular backdoor
- **Platform:** Windows
- **First known appearance:** First advertised on criminal forums in
  2011 (Zscaler ThreatLabz)
- **Tracking classification:** Reference dossier

## Technical profile

Originally a first-stage downloader that deploys second-stage malware,
SmokeLoader evolved into a modular framework with its own information
stealing functionality (Zscaler). Malpedia describes a generic backdoor
whose capabilities depend on the modules included in a given build, and
which frequently hides its C2 activity by generating requests to
legitimate sites such as microsoft.com, bing.com and adobe.com; the
actual payload download typically returns HTTP 404 while still carrying
data in the response body.

## Capabilities and behavior

Downloads additional modules enabling data theft, DDoS and cryptocurrency
mining. It detects analysis environments, generates fake network traffic
and obfuscates code, with new features plus improved encryption,
compression and hash algorithms across generations (Zscaler). Modern
builds register with the C2 by sending a bot ID and seller ID; the
server answers the getload command with a payload the malware writes to
disk and executes, and the getgrab command can pull an additional
SmokeLoader grabber module (Zscaler).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.smokeloader
tag.

## Detection and analysis

The noise-domain C2 trick (benign-looking hostnames, 404s that carry
payloads) is the fingerprint worth teaching analysts; watch for
getload/getgrab protocol artifacts. Compare with
[BumbleBee](../BumbleBee/) and [GuLoader](../GuLoader/) loaders.

## References

1. Zscaler ThreatLabz, "A brief history of SmokeLoader, part 1"
   (2026-04-16)
2. Malpedia, SmokeLoader family page

## Last reviewed

2026-11-28
