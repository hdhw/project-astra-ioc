<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# STOP/DJVU

> The consumer-facing ransomware behind cracked-software downloads,
> named for its .djvu extension and still spawning variants.
> (ransomware.org, SpyHunter)

## Overview

- **Aliases:** STOP/DJVU, STOP ransomware; variants incl. LKFR, LKHY,
  MOIA, MAAS, FATP
- **Category:** Ransomware (consumer-focused)
- **Platform:** Windows and Mac per SpyHunter; predominantly Windows in
  the wild
- **First known appearance:** First found 2018; named for the .DJVU
  extension of early iterations
- **Tracking classification:** Reference dossier

## Technical profile

A widespread ransomware family encrypting victims' files and demanding
payment, spread mainly through cracked software or adware from
unreliable websites (SpyHunter). ransomware.org documents an
exhaustive, evolving number of variants with many extensions,
including .bbil and .rrcc beyond the name-giving .djvu, .lkfr, .lkhy,
.moia and .fatp. It uses public key cryptography and deliberately
encrypts only the first 5MB of files to keep the system usable enough
for the victim to find the files and the ransom note.

## Capabilities and behavior

Targets user data like Microsoft Office documents, photos, videos,
music, PDFs and databases. The _readme.txt ransom note demands $980 to
decrypt files, with a 50% discount for acting within the first three
days. It sometimes sidecars malware that steals identity information,
and sometimes installs additional data-stealing malware. Data encrypted
with an offline key in 2019-era variants is a known decryptability
branch.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox; the _readme.txt note and
extension set above are cheap static triage keys.

## Detection and analysis

Cracked-software lures make this the most common ransomware an ordinary
user meets; the offline-key variants mean some victims can decrypt
without paying. See [Phobos](../Phobos/) for the small-business RDP
tier it contrasts with.

## References

1. ransomware.org, "STOP/DJVU Ransomware: What You Need To Know"
   (2023-05-17)
2. SpyHunter malware research, "Remove STOP/DJVU Ransomware"
   (2024-09-25)

## Last reviewed

2026-11-28
