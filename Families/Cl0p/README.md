<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Cl0p

> The extortion crew that abandoned encryption entirely and made its
> name with the 2023 MOVEit zero-day blitz. (CISA/FBI, Adversary Atlas)

## Overview

- **Aliases:** Cl0p, CL0P; Lace Tempest, Graceful Spider, FIN11,
  TA505, GOLD TAHOE, Baleful Scorpius
- **Category:** Data-theft extortion (ransomware lineage, encryption
  largely abandoned)
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

Cl0p perfected a model that made ransomware encryption largely
unnecessary: find a zero-day in a widely deployed managed file transfer
product, exploit every internet-facing instance in a single automated
burst, steal the data, and extort the victims (Adversary Atlas). In
the MOVEit campaign it exploited the SQL injection zero-day
CVE-2023-34362 across essentially every reachable MOVEit instance over
a single holiday weekend; the victim count exceeded 2,700
organizations and affected individuals exceeded 90 million, many of
whom had never heard of MOVEit because it ran behind their payroll
processor, benefits administrator or state agency. CISA/FBI advisory
AA23-158A (June 7, 2023) documented the campaign; the State
Department offered a Rewards for Justice payout for information on the
actors (June 16, 2023).

## Capabilities and behavior

Pure data-theft extortion: in most cases no ransomware was deployed at
all, because encryption would have added nothing to the leverage that
possession of the data already provided.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; AA23-158A carries the
campaign IOCs.

## Detection and analysis

Vendor-cluster caveat from the source itself: several designators are
marked partial, meaning a vendor's cluster overlaps Cl0p without being
synonymous; treating a partial correlation as equivalence is the most
common attribution error here. Note the TA505 alias ties this group to
the [FlawedAmmyy](../FlawedAmmyy/) RAT era.

## References

1. CISA/FBI joint advisory AA23-158A, "CL0P Ransomware Gang Exploits
   CVE-2023-34362 MOVEit Vulnerability" (2023-06-07)
2. Adversary Atlas, Cl0p actor profile

## Last reviewed

2026-11-28
