<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Predator

> Commercial spyware sold by Intellexa, deployed against journalists and
> politicians with a chain of five zero-days. (Citizen Lab, Talos)

## Overview

- **Aliases:** Predator; loader component "Alien" (Talos)
- **Category:** Commercial mobile spyware
- **Platform:** Android and iOS
- **Attribution:** Developed and sold by Israeli company Intellexa
- **Tracking classification:** Reference dossier

## Technical profile

Commercial spyware for mobile platforms developed and sold by Intellexa,
linked to surveillance operations targeting journalists, high-profile
European politicians and even Meta executives (BleepingComputer, citing
Citizen Lab and Talos work). Talos' analysis describes Predator and its
loader Alien working together to bypass traditional Android security
features. Delivery relied on five zero-day vulnerabilities discovered
in 2021: CVE-2021-37973, CVE-2021-37976, CVE-2021-38000 and
CVE-2021-38003 (all Google Chrome) and CVE-2021-1048 (Linux and
Android).

## Capabilities and behavior

Predator performs TLS decryption on browser communications using
user-level certificates, deliberately avoiding system-level
installation so device behavior stays unremarkable to the victim.
Researchers documented two modules, tcore and kmem, loaded inside
Predator's Python runtime environment, which could not be retrieved
from infected devices and remain uncharted (Talos/BleepingComputer).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; the Citizen Lab and Talos
reports carry the component-level detail.

## Detection and analysis

Commercial spyware sits outside the commodity tier this catalog mostly
covers, but its zero-day chains make it a benchmark for mobile defense.
See [Anatsa](../Anatsa/) for commodity Android banking and root README's
scope note on spyware.

## References

1. BleepingComputer, "Predator: Looking under the hood of Intellexa's
   Android spyware" (2023-05-25)
2. Cisco Talos, "Mercenary mayhem: A technical analysis of Intellexa's
   PREDATOR spyware"

## Last reviewed

2026-11-28
