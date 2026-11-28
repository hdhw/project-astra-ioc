<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# LockBit

Defensive reference for the LockBit family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Ransomware-as-a-service, Windows / Linux / ESXi encryptors |
| Malpedia | [win.lockbit](https://malpedia.caad.fkie.fraunhofer.de/details/win.lockbit) |
| Landmark event | Operation Cronos, February 2024 |
| Status | Brand alive in 2026 at reduced scale; successor builds analyzed |

## What it is

Before 2024, the most prolific ransomware operation in the world, run on an
affiliate model with leak-site-driven double extortion.

## Operation Cronos and after

February 2024: a coalition led by the UK NCA with the FBI and Europol seized
the public-facing infrastructure: leak site, control panels, affiliate
dashboards and a cache of decryption keys for past victims. The NCA assessed
in May 2024 that LockBit was operating at limited capacity.

The brand survived: a successor administrator announced LockBit 4 and later
LockBit 5 on rebuilt Tor infrastructure. LockBit 5.0 binaries for Windows,
Linux and ESXi were independently analyzed in 2025 and 2026; leak-site
listings continued through October 2026, though criminal claims do not by
themselves confirm victims, and evidence does not establish the original
pre-Cronos organization regained its former scale or central control.

The 2026 landscape per Ransomnews (2026-05-11): DragonForce, several minor
brands and lone operators still deploy LockBit-derived encryptors; the
leak-site economic model survived intact.

## Astra triage notes

- Version-branched family: 2.x through 5.x differ in encryptor details and
  extension behavior; record version with every hash.
- Affiliate reuse means LockBit-derived samples can belong to successor
  brands; attribute on config and campaign artifacts, not the name.

## References

1. Malpedia, LockBit family page
2. Ransomnews, LockBit two years after Operation Cronos (2026-05-11)
3. DeepStrike, LockBit ransomware analysis (updated 2026-07-13)

## Last reviewed

2026-11-28
