<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Chaos

Defensive reference for the Chaos family from **project astra**. Compiled
2026-11-28 from cited public sources. Static analysis only; no binaries are
hosted here.

## At a glance

| | |
| --- | --- |
| Type | Publicly released ransomware builder (Go, per one 2026 profile) |
| Malpedia | [win.chaos](https://malpedia.caad.fkie.fraunhofer.de/details/win.chaos) |
| First seen | June 2021 (SentinelOne) |
| Status | Builder actively forked; dozens of variants in the wild |

## What it is

A builder released in June 2021 under the fake name "Ryuk .Net Ransomware
Builder", later rebranded to Chaos. It has no connection to the real Ryuk
family, a naming trap worth flagging in any report. The builder has been
constantly updated, and multiple forks have been observed; Truesec indexed
over 50 samples tracked by their extension names alone. The builder's source
code leaked in early 2022, spawning copycat variants used by low-skill
actors.

## Behavior

Per a 2026 profile: AES-256-CBC with an RSA-2048 key, the `.chaos`
extension, a `read_it.txt` ransom note, `vssadmin delete shadows` execution,
an `HKCU\Software\Chaos` registry key and a `ChaosMutex` mutex. Ransom
demands reported around $200-500 per machine. Verify per-variant: forks
change extensions, note names and encryption parameters.

## Defender-relevant fact

Truesec cracked the builder and published a free decryptor through the No
More Ransom project. If a victim's variant is Chaos-derived, recovery may be
possible without paying.

## References

1. Truesec, Cracking the Chaos Ransomware Family
2. Malpedia, Chaos family page
3. BotEraser, Chaos profile (2026-06-02, behavioral claims)

## Last reviewed

2026-11-28
