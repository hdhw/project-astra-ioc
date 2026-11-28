<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# XWorm

Defensive reference for the XWorm family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Windows backdoor / RAT, .NET, sold as malware-as-a-service |
| Malpedia | [win.xworm](https://malpedia.caad.fkie.fraunhofer.de/details/win.xworm) |
| abuse.ch | [MalwareBazaar signature](https://bazaar.abuse.ch/browse/signature/Xworm/) |
| Status | Active as of late October 2026; several operators, not one group |

## What it is

A heavily obfuscated .NET backdoor sold to criminals, so many unrelated groups
run builds of it. Malpedia describes it as malware with a wide range of
capabilities "ranging from RAT to ransomware". Version 6 releases and new
delivery chains were documented through 2025.

## Capabilities

Keylogging, clipboard theft, screenshots, browser data, file theft, remote
shell; webcam and microphone in some builds. A plugin system adds more,
including ransomware in some builds, and plugins run in memory.

## Delivery

Chains change often. Documented patterns: phishing with shortcut files and
executables with ordinary names such as `discord.exe`; a JavaScript installer
that defeats AMSI, runs PowerShell and injects into `RegSvcs.exe`; trojanized
copies of the builder itself passed around GitHub, Telegram and YouTube.

## 2026 sighting (Breakglass Intelligence, published 2026-03-10)

A sample named `Token GrabberV2.exe` (SHA256
`84fae604e319f9bede31f822019f1b35a9a893c0873b195d85b0a9c486f40e9a`, submitted
to MalwareBazaar 2026-03-09) was classified as XWorm by six or more vendors
while carrying NjRAT-derived class architecture (`Stub.Main`,
`Stub.ClientSocket`, `Stub.Messages`, `Stub.USB`, `Stub.XLogger`), Georgian
script obfuscation and a dual-layer AES config. Dual-path C2: direct IP
`85[.]137[.]253[.]58` ports 9000 and 9090 (Shinomiya Hosting, AS215428,
bulletproof) and a tunnel at `windowsupdateservice[.]localto[.]net`.

## Astra triage notes

- The `Stub.*` class-name inheritance is the same NjRAT lineage we track in
  [RATon](../RATon/); treat "njrat" tags on Bazaar as a lead, not a verdict.
- abuse.ch IOC counts above are a third-party snapshot dated 2026-10-25;
  pull live counts from the Bazaar signature page before quoting.

## References

1. Malpedia, XWorm family page
2. MalwareBazaar, Xworm signature listing
3. 2-Spyware, XWorm RAT overview (abuse.ch counts checked 2026-10-25)
4. Breakglass Intelligence, XWorm as "Token GrabberV2" on Shinomiya hosting (2026-03-10)

## Last reviewed

2026-11-28
