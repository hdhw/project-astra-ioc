<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Luckyware: the family's alias and the source-file threat model

Working alias for the DarkSideRAT cluster. Community research published under the name **LuckywareReverse** uses Luckyware as the family's working name and reports that the malware is usually found **in source files** - distributed inside developer source trees and Visual Studio projects rather than only as a standalone dropped executable. That shifts part of the threat model onto developer workstations, SDK installs and project artifacts, and it matches what this dossier's own feed evidence already showed: the apex record's tags carry `luckyware` alongside DarkSideRAT ([3656290](https://urlhaus.abuse.ch/url/3656290/), [3726160](https://urlhaus.abuse.ch/url/3726160/)), so the alias and the family overlap was visible in the corpus before the community naming landed.

## The LuckywareReverse detection toolkit

What the LuckywareReverse tooling reports it detects, as published by that research. These are the researcher's own capability claims, not project astra test results.

| Feature | Description |
| --- | --- |
| PE section analysis | Detects malicious `.rcd` sections in executables |
| Chrono-logic detection | Flags droppers via millisecond timestamp naming |
| SDK integrity check | Scans Windows Kits for the VccLibaries backdoor |
| SUO/VCXPROJ cleaner | Identifies and nulls malicious Visual Studio project artifacts |
| YARA integration | Full ruleset covering C2 domains and XOR indicators |
| Automatic blocking | Syncs extracted C2 domains directly to the system hosts file |

## What that tells us about the family

- **Source-file delivery is the headline.** A `.rcd` PE section, doctored `.suo`/`.vcxproj` artifacts and a backdoored component planted in the Windows Kits SDK directory are all developer-tree artifacts. Anyone building someone else's source is in the blast radius, not just someone double-clicking an executable.
- **The VccLibaries name closes a loop.** The registry already tracks the `vcc-` naming family (`vcc-data[.]bond`, `vcc-library[.]uk`, and now `vcc-redistrbutable[.]help`, note the misspelling). A backdoor planted in Windows Kits under a `VccLibaries` name and a `vcc-` domain family point at the same operator branding.
- **Chrono-logic naming** means droppers named after millisecond timestamps; a file named like a stopwatch is a soft tell worth grepping source trees for.
- **Hosts-file blocking is a detection layer, not a fix.** Writing C2 domains to the system hosts file is coarse: it is machine-wide, trivially bypassed by the family's own DNS-over-HTTPS path (`dns.google/resolve`, documented in `sample-analysis.md`), and shared edges mean some entries can collide with benign infra. The project's own PC watcher deliberately ignores shared Cloudflare edges for exactly that reason.

## Indicator set (YARA string block, as relayed)

22 strings from the LuckywareReverse ruleset, `nocase` throughout. Nine overlap the existing registry; the ten new domains and one new IP are logged in `domains.md` under the wave-2 section.

```
$d1  = "devruntime.cy"          // already tracked
$d2  = "zetolacs-cloud.top"     // already tracked
$d3  = "frozi.cc"               // already tracked
$d4  = "exo-api.tf"             // already tracked
$d5  = "nuzzyservices.com"      // NEW
$d6  = "darkside.cy"            // already tracked (apex)
$d7  = "balista.lol"            // NEW
$d8  = "phobos.top"             // NEW
$d9  = "phobosransom.com"       // NEW
$d10 = "pee-files.nl"           // already tracked
$d11 = "vcc-library.uk"         // already tracked
$d12 = "luckyware.co"           // NEW
$d13 = "luckyware.cc"           // NEW
$d14 = "91.92.243.218"          // already tracked (apex historical IP)
$d15 = "dhszo.darkside.cy"      // already tracked
$d16 = "188.114.96.11"          // NEW (shared Cloudflare edge)
$d17 = "risesmp.net"            // stays a disputed exclusion here
$d18 = "i-like.boats"           // NEW
$d19 = "luckystrike.pw"         // NEW
$d20 = "krispykreme.top"        // NEW
$d21 = "vcc-redistrbutable.help" // NEW
$d22 = "i-slept-with-ur.mom"    // already tracked
```

The rule body and condition were not relayed; only the string block is recorded here.

## Evidence discipline

- **Alias**: corroborated independently by this dossier's own URLhaus tag evidence; treat Luckyware = DarkSideRAT cluster as working attribution, not a renamed family.
- **New domains and IP**: community intel, not yet corroborated per-domain. See the wave-2 table in `domains.md` for DNS state at add time.
- **`risesmp[.]net` divergence**: the LuckywareReverse set includes it, but this registry keeps it excluded (XMRig false-positive, ANY.RUN report). It stays excluded until a feed record re-validates it; the divergence is deliberate, not an oversight.
- **`phobos[.]top` / `phobosransom[.]com`**: naming overlaps the separate Phobos ransomware family. Recorded because the ruleset names them; treated as a naming hazard, not evidence of a Phobos link.

## Disclaimer

Intelligence is provided as-is for defensive use. Attribution notes state their evidence level; where a link is inferred rather than confirmed, the note says so. Do not visit or resolve the listed infrastructure from a normal workstation.

## Last reviewed

2026-12-17
