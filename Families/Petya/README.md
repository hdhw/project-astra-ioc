<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Petya / NotPetya

> From 2016 ransomware curiosity to the June 2017 NotPetya outbreak: a
> "ransomware" with no workable decryption, functionally a wiper.
> (Wikipedia, CISA)

## Overview

- **Aliases:** Petya, NotPetya, Mischa (companion payload)
- **Category:** Ransomware with wiper behavior
- **Platform:** Windows
- **First known appearance:** Petya discovered March 2016; NotPetya
  outbreak June 27, 2017
- **Attribution:** NotPetya blamed on Russia's Sandworm group within
  the GRU by researchers, Google and several governments (Wikipedia)
- **Tracking classification:** Reference dossier

## Technical profile

Petya was flagged at discovery as "the next step in ransomware
evolution" (Check Point, via Wikipedia); early versions disguised the
payload as a PDF email attachment. The companion payload Mischa is a
more conventional ransomware encrypting user documents and executables
without needing administrative privileges. NotPetya differs mainly in
propagation: it leverages EternalBlue against the MS17-010 SMB
vulnerability (patched by Microsoft March 14, 2017) to move laterally
within infected networks, and encrypts files with extensions from a
hard-coded list (CISA).

## Capabilities and behavior

NotPetya encrypts the victim's files with a dynamically generated
128-bit key and creates a unique victim ID, but there is no evidence
of a relationship between the encryption key and the ID, meaning it
may not be possible for the attacker to decrypt the files even if the
ransom is paid; CISA concludes it behaves more like destructive
malware than ransomware. The June 2017 outbreak originated in Ukraine
through tainted accounting software and hit multiple countries and
sectors.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. CISA
published MIFR analysis and CSV IOC sets for the NotPetya variant.

## Detection and analysis

Classify NotPetya-adjacent incidents as destructive events, not
recoverable ransomware. See [HermeticWiper](../HermeticWiper/) and
[WhisperGate](../WhisperGate/) for the modern destructive-malware
lineage that followed the same pattern.

## References

1. Wikipedia, "Petya (malware family)" (retrieved 2026-11)
2. CISA alert, "Petya Ransomware" (updated 2018-02-15)

## Last reviewed

2026-11-28
