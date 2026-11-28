<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Akira

> Ransomware-as-a-service operation first observed March 2023, still
> active through 2026 with no law-enforcement disruption. (Adaptive
> Security, DeXpose)

## Overview

- **Aliases:** Akira; the Rust-based Megazord variant deployed from
  August 2023
- **Category:** Ransomware, RaaS
- **Platform:** Windows first; Megazord variant Rust-based
- **First known appearance:** March 2023
- **Status:** Active as of August 2026 (Akira v2 current variant, Tor leak
  site online); no indictment, sanction, arrest or disruption operation
  had named the group through August 26, 2026
- **Tracking classification:** Reference dossier

## Technical profile

Steals data before encrypting, then threatens publication: double
extortion is the standing method, so publication remains a live
consequence even where a victim restores from backups.

## Capabilities and behavior

Scale per the 2026 reporting: over 250 organizations impacted across
North America, Europe and Australia by the FBI/CISA count as of January
1, 2024, with about $42 million in proceeds; Halcyon's April 2026
research put claimed victims above 1,400 since 2023. Entry point per the
FBI/CISA advisory: VPN services without MFA, ahead of every other
technique, plus eight named vulnerabilities across Cisco, SonicWall,
VMware and Veeam products (CVE-2020-3259, CVE-2023-20269, CVE-2020-3580,
CVE-2023-28252, CVE-2024-37085, CVE-2023-27532, CVE-2024-40711,
CVE-2024-40766). Researchers believe credentials and OTP seeds stolen
through CVE-2024-40766 let it generate valid codes even after patching;
credential resets are the fix. Encrypted-file extensions: .akira, and
.powerranges for Megazord. 84 victims posted in March 2026, its second
busiest month on record.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; extension-based triage is
unreliable because lookalike families reuse the same extensions.

## Detection and analysis

Most intrusions begin at a SonicWall SSL VPN (Huntress, August 2026).
The advisory describes Akira as an imminent threat to critical
infrastructure. Defensive priorities in the sources' own terms: MFA on
every VPN, fast patching of the named CVEs, and credential resets, since
patching alone does not invalidate stolen OTP seeds.

## References

1. Adaptive Security, Akira ransomware: attack chain, victims, and 2026
   status (2026-09-06)
2. DeXpose, Akira ransomware: attack chain, TTPs and protection
   (2026-10-06)

## Last reviewed

2026-11-28
