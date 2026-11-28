<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# CryptoLocker

> The 2013 ransomware that wrote the modern playbook, distributed
> through the GameOver ZeuS botnet. (Wikipedia)

## Overview

- **Aliases:** CryptoLocker; distributed via GameOver ZeuS (GOZ, aka
  P2P ZeuS, ZeuS3, GoZeus)
- **Category:** Ransomware (the modern-era template)
- **Platform:** Windows
- **First known appearance:** Distributed through GameOver ZeuS in
  2013
- **Attribution:** GameOver ZeuS developed by Russian cybercriminal
  Evgeniy Bogachev
- **Tracking classification:** Reference dossier

## Technical profile

In 2013 the "business club" behind GameOver ZeuS began using the botnet
to distribute CryptoLocker, ransomware that encrypted the contents of
victim computers and demanded payment in prepaid cash vouchers or
bitcoin for a decryption key (Wikipedia). GOZ itself was created in
2011 as a successor to Jabber Zeus, another Bogachev project, and ran
bank fraud causing roughly USD 100 million in damages.

## Capabilities and behavior

Loss estimates diverge sharply: Wikipedia's GOZ entry carries the
millions-of-dollars framing, while takedown researcher Michael Sandee
gave a much lower estimate of USD 3 million for CryptoLocker's entire
run. In June 2014 an international operation disrupted the GameOver
ZeuS botnet and US charges were brought against its leader. Josephine
Wolff argues GOZ's legacy lies not in its P2P botnet design but in the
precedent CryptoLocker set for every ransomware attack since.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; historic GOZ IOC sets
were published with the 2014 takedown.

## Detection and analysis

Historic, but its extortion workflow is the ancestor of everything in
the repo's Ransomware section; see [Zeus](../Zeus/) for the botnet
lineage and [REvil](../REvil/) for where the model went.

## References

1. Wikipedia, "Gameover ZeuS" (retrieved 2026-11)
2. International Enforcement Law Reporter, "Multilateral Action
   Disrupts 'Gameover Zeus' Botnet and 'Cryptolocker' Ransomware"
   (2014-09), via Wikipedia

## Last reviewed

2026-11-28
