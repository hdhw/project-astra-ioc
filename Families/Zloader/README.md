<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Zloader

> A loader born from leaked Zeus code, turned Zeus-download-then-banking
> trojan, revived by a 2019 spam surge. (Malpedia, ANY.RUN)

## Overview

- **Aliases:** Zloader, DEloader (Fortinet, June 2016), Terdot (Malpedia:
  win.zloader)
- **Category:** Loader for the Zeus line, later banking trojan
- **Platform:** Windows
- **First known appearance:** Initial samples May 2016
- **Attribution:** Distributed notably by Hancitor (TA511)
- **Tracking classification:** Reference dossier

## Technical profile

The family began as a small loader downloading "Zeus OpenSSL", with
functions borrowed from Zeus 2.0.8.9 (versioning, nrv2b compression,
binstorage labels) (Malpedia). Initial May 2016 samples were 17,920
bytes; v1.11.0.0 (September 2016) added visualEncrypt/Decrypt at
27,648 bytes; January 2017's v1.15.0.0 added obfuscation, pushing size
to roughly 80 KB, at which point it became known as Zloader aka Terdot.
ANY.RUN notes the "Z" flags descent from the Zeus banking trojan,
whose leaked code it is constructed from, and records first observation
in 2016 attacking Canadian banking organizations.

## Capabilities and behavior

As a banking trojan it uses web injects to steal victims' passwords and
authentication codes (ANY.RUN). Macros in malspam download a loader
that connects to the C2 and installs the final payload. Detection
anchors: registry keys with pseudo-random names under
HKEY_CURRENT_USER\Software\Microsoft and pseudo-random directories
inside %APPDATA%. Hancitor (TA511) worked with Zloader for almost two
years before moving to Panda Banker, after which the family went
quiet until a winter 2019 surge spanning over 100 email campaigns.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.zloader tag.

## Detection and analysis

Versioning shared with the Zeus OpenSSL payload it delivered means
config parsers built for Zeus often accept Zloader builds. See
[Zeus](../Zeus/) for the parent and [QakBot](../QakBot/) for the
banking-trojan loader tier.

## References

1. Malpedia, Zloader family page
2. ANY.RUN malware trends, Zloader (2026-09-03)

## Last reviewed

2026-11-28
