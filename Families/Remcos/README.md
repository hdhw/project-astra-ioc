<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Remcos

Defensive reference for the Remcos family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Remote access tool, sold commercially, widely abused |
| Vendor | BreakingSecurity (markets it as surveillance / pen-test software) |
| Malpedia | [win.remcos](https://malpedia.caad.fkie.fraunhofer.de/details/win.remcos) |
| Status | Long-running; used by both criminal and espionage-adjacent actors |

## What it is

Remcos is advertised as legitimate surveillance and penetration-testing
software but has been used in numerous hacking campaigns. Once installed it
opens a backdoor giving the remote user full access to the machine.

## Who uses it

- UAC-0050, a threat actor active since 2020, distributes Remcos to
  government agencies in Ukraine through phishing, including lures that
  impersonate the Security Service of Ukraine (Malpedia actor profile).
- TA558 distributes Remcos alongside njRAT, VenomRAT and more recently XWorm.

## Astra triage notes

- Dual-use classification means "Remcos" detections are not automatically
  criminal use, but distribution patterns (phishing lures, cracked-software
  bundles) separate the abuse cases from licensed use.
- Config extraction: the Remcos config block (host, port, key) sits at a
  fixed structure in builds we have reviewed publicly; recovery from packed
  samples needs the usual deobfuscation pass.

## References

1. Malpedia, Remcos family page
2. Malpedia, UAC-0050 actor profile

## Last reviewed

2026-11-28
