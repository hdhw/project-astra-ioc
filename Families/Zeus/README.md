<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Zeus

> One of the most influential banking trojans in malware history; its 2011
> source-code leak shaped a whole generation of banking malware. (MITRE,
> CrowdStrike)

## Overview

- **Aliases:** Zbot, Wsnpoem, Zeus Panda (variant, MITRE S0330)
- **Category:** Banking trojan / botnet
- **Platform:** Windows (Zeus Panda documented XP through 10)
- **Development status:** Original family historical; source code leaked
  in 2011 (MITRE), spawning descendants including Citadel, Gameover Zeus
  and Zeus Panda
- **Tracking classification:** Reference dossier

## Technical profile

Historically delivered via phishing emails and drive-by downloads from
compromised or malicious websites. Per CrowdStrike, the two primary goals
are stealing financial information and adding machines to a botnet, and
most variants deliberately avoid long-term damage to infected devices.

## Capabilities and behavior

Browser session hijacking and web injection capture credentials as victims
enter them on banking sites, plus keylogging (per the family catalog
profile citing MITRE).

## MITRE ATT&CK

Zeus Panda variant: [S0330](https://attack.mitre.org/software/S0330/).
Technique mappings live on the MITRE page; none restated here without a
source.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. The family's
IOC value is historical; live variants mostly live under descendant names
(Citadel, Gameover Zeus). Feed of record: abuse.ch MalwareBazaar win.zeus
tag.

## Detection and analysis

Treat descendants as the active problem. The leak means descendant code
shares the Zeus base, so family-level YARA hits often map to a descendant
rather than Zeus itself; confirm the variant before attributing.

## References

1. Malpedia, Zeus family page (CrowdStrike summary)
2. MITRE ATT&CK, Zeus Panda (S0330) and the 2011 source-leak note
3. SystemHelpDesk malware-families catalog, Zbot profile (2026-06-09)

## Last reviewed

2026-11-28
