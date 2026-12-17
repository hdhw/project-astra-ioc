<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# DarkSideRAT

Defensive IOC intelligence for the DarkSideRAT family (**also known as Luckyware**) and the `darkside[.]cy` infrastructure cluster, from **project astra**. Community research (LuckywareReverse, 2026-12-17) names the family Luckyware and reports delivery inside source files; see `luckyware.md`. Static analysis only; samples are never executed and no binaries are hosted here.

## At a glance

- **17 domains** in the working registry (see `domains.md`), 1 disputed exclusion; 12 resolving, 5 dead at DNS at compile time (2026-11-22/23), **plus a 10-domain wave-2 set** from the LuckywareReverse YARA rules (added 2026-12-17, uncorroborated, 1 resolving at add time).
- **32 hashes** in the database (see `hashes.md`): 25 MalwareBazaar family samples, 3 URLhaus payload records, 1 low-confidence triage lead, the analysis sample, 1 disputed exclusion.
- **URLhaus**: 26 DarkSideRAT-labelled payloads across 15 hosts; observation window **2025-09-08 → 2026-11-05**.
- **MalwareBazaar**: 25 samples under the DarkSideRAT signature; abuse.ch publishes 0 domains / 0 IPs / 0 URLs in the family's IOC sets; ThreatFox had 0 IOCs under `win.darkside_rat` / `win.darksiderat` as of 2026-11-22.
- **Delivery pattern**: a recurring `/Stb/Retev.php` dropper path shared across the cluster, plus a `/get_stub.php?id=` stage-2 gate recovered from a sample config.

## Files

- `domains.md` - the full domain registry with status, DNS, evidence and per-domain notes.
- `hashes.md` - the full hash database with dates, tags, reporters and cross-cluster links.
- `sample-analysis.md` - static analysis of a family build: XOR-recovered config, Triage sandbox verdicts, and the sandbox C2 gap.
- `luckyware.md` - the Luckyware alias, the source-file delivery model, and the LuckywareReverse detection toolkit and YARA indicator set.
- `domains.txt` / `sha256-samples.txt` - plain-line IOC feeds (25 family sample hashes).

## The C2 story

`darkside[.]cy` started as a feed lead. URLhaus host evidence (first seen 2025-10-04, historical IP 91.92.243.218) and a MalwareBazaar sample whose tags name the domain made it a strong hypothesis; static analysis of a family build then recovered the literal C2 string `darkside[.]cy` compiled into its XOR-obfuscated config, making the apex **evidence-backed** rather than researcher-attributed. The apex, `api.` and `dhszo.` subdomains all sit on one shared Cloudflare pair (104.21.85.70, 172.67.203.29); Cloudflare edges are shared infrastructure and never host attribution.

The apex is live, WHOIS-private, flagged phishing (Gridinsoft 1/100, vendor blacklists), and its page shows a "Suspected phishing site" takedown notice. The household DNS guard has blocked the family domains since 2026-11-23.

## What the config tells us

XOR-unwrapped config strings from the analyzed build: C2 over plaintext HTTP, DNS-over-HTTPS resolution via `dns.google/resolve` (with a direct-IP fallback, evading local DNS logging), the distinctive `GodzillaLOL` user-agent suffix, the `Global\PFNX_Side` host mutex, `//BUILDID` / `//OWNERID` builder markers, and dynamically resolved NT APIs including `NtManageHotPatch` (hotpatch-based injection, a Windows 11-era technique). Full table in `sample-analysis.md`.

## Gaps

- The C2 handshake was never observed firing in any sandbox run (Triage behavioral + ANY.RUN); only benign Windows PKI CRL traffic was seen. The gate appears choosy about its host.
- The operator, registration and true hosting behind the Cloudflare edges remain unattributed.
- The `/Stb/Retev.php` cluster's payload-sharing graph is medium confidence: feed records support the URLs, not ownership.

## Disclaimer

Intelligence is provided as-is for defensive use. Attribution notes state their evidence level; where a link is inferred rather than confirmed, the note says so. Do not visit or resolve the listed infrastructure from a normal workstation.

## References

First-party dossier: all findings are project astra's own static analysis. Cross-cluster evidence lives in this folder's own files (domains.md, hashes.md, sample-analysis.md); external tracker reads are dated in place.

## Last reviewed

2026-12-17
