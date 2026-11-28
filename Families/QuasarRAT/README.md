<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# QuasarRAT

Defensive reference for the QuasarRAT family from **project astra**.
Compiled 2026-11-28 from cited public sources. Static analysis only; no
binaries are hosted here.

## At a glance

| | |
| --- | --- |
| Type | Open-source C# remote administration tool for Windows, MIT-licensed |
| Also known as | Quasar, xRAT |
| MITRE ATT&CK | QuasarRAT (S0262) |
| Malpedia | [win.quasar_rat](https://malpedia.caad.fkie.fraunhofer.de/details/win.quasar_rat) |
| Status | Public on GitHub since at least 2014; abused by criminals and espionage groups alike |

## What it is

A fully functional open-source RAT whose public code made it a regular in
criminal and espionage campaigns. It is usually packed to make analysis of
the (public) source harder.

## Capabilities

Per MITRE: keylogging, webcam viewing, remote desktop, credential theft from
browsers and FTP clients, and AES-encrypted command and control.

## Who uses it

MITRE lists seven groups: Patchwork, LazyScripter, Gorgon Group, Kimsuky,
menuPass (APT10), BackdoorDiplomacy and APT-C-36 (Blind Eagle), plus many
criminal operators. Blind Eagle pairs it with other commodity RATs
(AsyncRAT, BitRAT, LimeRAT, njRAT, Remcos). In Kimsuky-linked campaigns
Quasar provided the remote execution used to deploy Funhouse ransomware.

## Detection and lineage

- Vendor guidance hunts TLS sessions presenting the default
  `CN=Quasar Server CA` certificate; builders regenerate certs, so treat the
  default as a lead, not a rule.
- VenomRAT is built on Quasar's codebase; classify builds on capability and
  config, not on the RAT name in a vendor tag.

## References

1. Malpedia, Quasar RAT family page
2. MITRE ATT&CK, QuasarRAT (S0262)
3. Brandefense Odin Research, What is Quasar RAT (2026-11-21)

## Last reviewed

2026-11-28
