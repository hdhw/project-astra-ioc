<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Phobos

Defensive reference for the Phobos family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Ransomware, RDP-brute-force delivery |
| Malpedia | [win.phobos](https://malpedia.caad.fkie.fraunhofer.de/details/win.phobos) |
| First seen | 2017, descended from Dharma (CrySIS) |
| Status | Still active |

## What it is

A long-running ransomware family descended from Dharma, known as CrySIS,
that appeared in 2017. Its main vector is hacked RDP connections, weak or
open Remote Desktop servers, a cheap underground commodity. After
execution it deletes shadow copies and drops ransom notes asking the victim
to contact attacker-controlled emails; operators negotiate ransom amounts
case by case.

## Track record

Per ANY.RUN's overview, Phobos accounted for 8.9% of submitted ransomware
attacks in 2019 and was one of the most common strains with 9.70% of
submissions in Q1 2020. It still ran active analyses in 2026.

## Related

- The 8Base group used a customized Phobos with SmokeLoader (Malpedia).

## Astra triage notes

- Verify extensions per variant: Dharma-lineage builders cycle through
  extension sets (`.phobos`, `.phobos_<id>`, and similar), so hash-only
  matching misses rebuilt samples.
- RDP compromise is the delivery story: the IOC that matters most is the
  attacker's access infrastructure, not just the binary.

## References

1. Malpedia, Phobos family page (MalwareBytes delivery note)
2. ANY.RUN, Phobos malware overview (2026-06-18)

## Last reviewed

2026-11-28
