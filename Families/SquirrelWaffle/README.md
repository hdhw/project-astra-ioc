<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# SquirrelWaffle

> Malspam-delivered Office-document loader from September 2021 that fed
> Qakbot and Cobalt Strike. (Cisco Talos, Malpedia)

## Overview

- **Aliases:** SquirrelWaffle (Malpedia: win.squirrelwaffle)
- **Category:** Loader
- **Platform:** Windows
- **First known appearance:** Earliest campaign files submitted to
  public repositories September 10, 2021 (Cisco Talos)
- **Tracking classification:** Reference dossier

## Technical profile

A malware loader distributed as a malicious Office document in spam
campaigns, giving attackers an initial foothold and a channel to
deliver further malware (Sophos via Malpedia). Talos describes primary
delivery through malicious spam email; ZIP archives and associated
maldocs are rotated across emails, producing large quantities of unique
samples, while the distribution URLs stay fairly common across samples
within a given campaign.

## Capabilities and behavior

Talos documented SquirrelWaffle levering malspam to deliver
[QakBot](../QakBot/) and Cobalt Strike, putting infected systems on the
standard criminal intrusion path. Talos assessed the family could
become "the next big player in the spam space."

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the
win.squirrelwaffle tag.

## Detection and analysis

Maldoc rotation means per-sample hash blocking loses; campaign-level
distribution URLs are the durable pivot. See [IcedID](../IcedID/) and
[QakBot](../QakBot/) for the loader-to-intrusion relay it plugged into.

## References

1. Cisco Talos, "SQUIRRELWAFFLE Leverages malspam to deliver Qakbot,
   Cobalt Strike" (2021-10-26)
2. Malpedia, Squirrelwaffle family page (Sophos summary)

## Last reviewed

2026-11-28
