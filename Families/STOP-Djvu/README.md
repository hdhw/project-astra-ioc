<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# STOP/Djvu

Defensive reference for the STOP (Djvu) ransomware family from **project
astra**. Compiled 2026-11-28 from cited public sources. Static analysis only;
no binaries are hosted here.

## At a glance

| | |
| --- | --- |
| Type | Consumer-targeted ransomware, Windows |
| First seen | December 2017 (MalwareHunterTeam) |
| Malpedia | [win.stop](https://malpedia.caad.fkie.fraunhofer.de/details/win.stop) |
| Attribution | Possibly TA505-linked; debated, treat as unconfirmed |
| Status | Continuous operation since 2018; targets individuals and small businesses |

## What it is

The classic "you downloaded a crack" ransomware. It encrypts files with
AES-256 but only the first 5 MB of each file, appends one of many extension
variants plus a victim ID, and drops `_readme.txt` notes in folders. Reported
demands run about $490 with a 72-hour deadline rising to $980 (older
reporting; Trend Micro cites a $490 to $1,200 range). Offline-mode builds use
hardcoded keys, which is why offline variants are decryptable for free; online
variants are not.

## Delivery

Software cracks and illegal activation tools downloaded from torrent or
otherwise untrustworthy sources, usually bundled with adware.

## Static tells (as reported by sources, 2026)

- Registry Run key: `HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Run\wupdate`
- Mutex: `Global\ctf_subsystem`
- User-Agent (spoofed): `Mozilla/5.0 (Windows NT 6.1; Trident/7.0; rv:11.0) like Gecko`
- C2 domains commonly on `.top`, `.xyz` and `.club`, Namecheap-registered;
  `djvu[.]top` cited by BotEraser (2026-06-02)
- C2 ports: 8080 or 80

## Astra triage notes

- The dozens of extension variants map to different builds and eras; the
  extension plus victim ID is itself triage data.
- First 5 MB-only encryption means large files stay partially readable, which
  helps file-type and sample-context recovery in analysis.

## References

1. Malpedia, STOP family page
2. BotEraser, STOP malware profile (2026-06-02)
3. Brandefense, Stop/Djvu research summary

## Last reviewed

2026-11-28
