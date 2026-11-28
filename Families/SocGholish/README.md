<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# SocGholish

> The "Pioneer of Fake Updates": a JavaScript loader posing as browser
> updates, now an initial-access broker for hire. (Silent Push, MITRE)

## Overview

- **Aliases:** SocGholish, FakeUpdates (MITRE ATT&CK S1124); operator
  TA569, also tracked as Mustard Tempest, DEV-0206, UNC1543
- **Category:** JavaScript loader, initial access broker (MaaS)
- **Platform:** Windows (JavaScript-based delivery)
- **First known appearance:** First public mentions between end of 2017
  and mid-2018 (Silent Push)
- **Tracking classification:** Reference dossier

## Technical profile

A JavaScript-based loader used since at least 2017 against multiple
sectors globally for initial access, primarily through drive-by
downloads masquerading as software updates (MITRE ATT&CK). The primary
tactic involves deceptive "fake browser update" lures, often initiated
by JavaScript injections on compromised websites (Silent Push). Lures
are meticulously crafted as urgent updates for Chrome or Firefox and
other software such as Adobe Flash Player or Microsoft Teams.

## Capabilities and behavior

Operated by TA569, SocGholish functions as a malware-as-a-service
vendor selling access to compromised systems to financially motivated
clients, having evolved from a straightforward malware family into a
sophisticated initial access broker (Silent Push). DEV-0243 is the
main, if not exclusive, customer for high-value infections, and may be
involved in spreading SocGholish directly via Raspberry Robin.

## MITRE ATT&CK

MITRE ATT&CK tracks SocGholish as software S1124; see that page for the
live technique mapping.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.socgholish
tag; Silent Push maintains related infrastructure research.

## Detection and analysis

The fake-update page is the whole con: block the lure pattern, not just
the payload. Downstream pivots matter because sold access feeds other
families' intrusions. Compare with [GuLoader](../GuLoader/) and
[BumbleBee](../BumbleBee/) loaders.

## References

1. MITRE ATT&CK, SocGholish software S1124
2. Silent Push, "Unmasking SocGholish" (2025-08-07)

## Last reviewed

2026-11-28
