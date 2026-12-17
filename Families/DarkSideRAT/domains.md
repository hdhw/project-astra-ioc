# Domain registry

Working set of 17 domains from the project astra investigation (compiled 2026-11-22/23 from URLhaus, MalwareBazaar, live DNS, public sandbox reports and static sample analysis).

**"Collected" means the domain is in the investigation set, not that every domain is independently confirmed DarkSideRAT infrastructure.** Confidence is stated per row; sibling clusters and untagged sightings are kept separate from confirmed family infrastructure.

Statuses reflect live DNS resolution at compile time (2026-11-22/23). Cloudflare edge IPs are shared infrastructure and never count as host attribution.

| Domain | Status | Role | DNS at compile time | Evidence |
| --- | --- | --- | --- | --- |
| `darkside[.]cy` | live · Cloudflare-fronted | Family apex / payload host | 104.21.85.70, 172.67.203.29 (Cloudflare) | [3656290; 3726160](https://urlhaus.abuse.ch/url/3656290/) |
| `api[.]darkside[.]cy` | live · Cloudflare-fronted | Delivery endpoint | 104.21.85.70, 172.67.203.29 (shared with apex) | [3928974; 3928959](https://urlhaus.abuse.ch/url/3928974/) |
| `dhszo[.]darkside[.]cy` | live · Cloudflare-fronted | Sandbox-observed subdomain | 104.21.85.70, 172.67.203.29 (shared with apex) | [ANY.RUN analysis f7099f26… / 832a0511-… (phishing-ml, malicious activity)](https://any.run/report/f7099f26ec5bc86ec2a73034a5cb4fa5e0533ae9d0243c850b25b74fe41cb284/832a0511-2a07-46b3-9d2b-9101e84994b8) |
| `pee-files[.]nl` | live · Cloudflare-fronted | Delivery endpoint | 104.21.2.68, 172.67.128.219 (Cloudflare) | [3928970; 3928961](https://urlhaus.abuse.ch/url/3928970/) |
| `devruntime[.]cy` | live · Cloudflare-fronted | Delivery endpoint | 104.21.18.180, 172.67.183.25 (Cloudflare) | [3928971](https://urlhaus.abuse.ch/url/3928971/) |
| `exo-api[.]tf` | live · Cloudflare-fronted | Delivery endpoint | 104.21.75.78, 172.67.217.143 (Cloudflare) | [3928972](https://urlhaus.abuse.ch/url/3928972/) |
| `vcc-data[.]bond` | live · Cloudflare-fronted | Delivery endpoint (newest sighting) | 104.21.30.185, 172.67.173.133 (Cloudflare) | [4059062](https://urlhaus.abuse.ch/url/4059062/) |
| `pubshierstext[.]top` | live · Cloudflare-fronted | Delivery endpoint | 104.21.78.187, 172.67.168.88 (Cloudflare) | [3619735](https://urlhaus.abuse.ch/url/3619735/) |
| `vcc-library[.]uk` | dead · NXDOMAIN | Delivery endpoint | NXDOMAIN (dead at DNS) | [3697097](https://urlhaus.abuse.ch/url/3697097/) |
| `frozi[.]cc` | dead · NXDOMAIN | Delivery endpoint | NXDOMAIN (dead at DNS) | [3609122; 3607894; 3588886; 3582116](https://urlhaus.abuse.ch/url/3609122/) |
| `zetolacs-cloud[.]top` | dead · NXDOMAIN | Payload host | NXDOMAIN (dead at DNS) | [3482061](https://urlhaus.abuse.ch/url/3482061/) |
| `i-slept-with-ur[.]mom` | dead · NXDOMAIN | Delivery endpoint | NXDOMAIN (dead at DNS) | [3697098](https://urlhaus.abuse.ch/url/3697098/) |
| `elpolacodelsur1[.]duckdns[.]org` | live · dynamic DNS | VBS dropper host | 192.169.69.25 (live, dynamic DNS) | [3823230; 3823225](https://urlhaus.abuse.ch/url/3823230/) |
| `elpolacodelsur2[.]duckdns[.]org` | live · dynamic DNS | VBS dropper host | 186.169.50.58 (live, dynamic DNS) | [3823232 / 3823217; www. alias: 3823209 / 3823206](https://urlhaus.abuse.ch/url/3823232/) |
| `elpolacodelsur3[.]duckdns[.]org` | live · dynamic DNS | VBS dropper host | 186.169.50.58 (live, dynamic DNS) | [3823226 / 3823218; www. alias: 3823229 / 3823222](https://urlhaus.abuse.ch/url/3823226/) |
| `sostexampp[.]duckdns[.]org` | live · dynamic DNS | VBS dropper host | 186.169.50.58 (live, dynamic DNS) | [3626692; 3626690](https://urlhaus.abuse.ch/url/3626692/) |
| `risesmp[.]net` | disputed / excluded | Disputed — likely unrelated | not re-checked | none |

## Per-domain notes

### darkside[.]cy
- Record: [3656290 — darkside[.]cy/Joony.txt (DarkSideRAT · luckyware · stealer)](https://urlhaus.abuse.ch/url/3656290/)
- Record: [3726160 — darkside[.]cy/funydolphins.png (2025-12-05 · luckyware · stealer, reporter LUANOTEXCEPTION)](https://urlhaus.abuse.ch/url/3726160/)
- Note: First seen on URLhaus 2025-10-04. Historical IP 91.92.243.218. Parent of the api. and dhszo. subdomains, all on one Cloudflare pair. Live, WHOIS-private, Gridinsoft 1/100 phishing flag; apex shows a 'Suspected phishing site' takedown page. Static analysis of a family sample (Nov 22) recovered the literal C2 string darkside[.]cy compiled into its config — the apex is now evidence-backed, not just researcher-attributed.

### api[.]darkside[.]cy
- Record: [3928974 — /Stb/Retev.php (2026-10-05, offline)](https://urlhaus.abuse.ch/url/3928974/)
- Record: [3928959 — /Stb/Retev.php (2026-10-05, offline)](https://urlhaus.abuse.ch/url/3928959/)
- Note: Direct DarkSideRAT-tagged URLhaus records (upgraded from a feed-only lead in v2). Reporters vxcnn and Anonymous.

### dhszo[.]darkside[.]cy
- Record: [ANY.RUN analysis f7099f26… / 832a0511-… (phishing-ml, malicious activity)](https://any.run/report/f7099f26ec5bc86ec2a73034a5cb4fa5e0533ae9d0243c850b25b74fe41cb284/832a0511-2a07-46b3-9d2b-9101e84994b8)
- Note: Subdomain of the apex, same Cloudflare pair. Family link is via the sandbox report, not a family attribution.

### pee-files[.]nl
- Record: [3928970 — /Stb/Retev.php (2026-10-05, online)](https://urlhaus.abuse.ch/url/3928970/)
- Record: [3928961 — /Stb/Retev.php (2026-10-05, online)](https://urlhaus.abuse.ch/url/3928961/)
- Note: Shares payloads 600fd59a…067d and 245c4870…365f with devruntime and exo-api. Tagged Darkside.cy by URLhaus.

### devruntime[.]cy
- Record: [3928971 — /Stb/Retev.php (2026-10-05, offline)](https://urlhaus.abuse.ch/url/3928971/)
- Note: Shares payload 600fd59a…067d with pee-files and exo-api. Tagged Darkside.cy by URLhaus.

### exo-api[.]tf
- Record: [3928972 — /Stb/Retev.php (2026-10-05, online)](https://urlhaus.abuse.ch/url/3928972/)
- Note: One of the few October-batch URLs still live. A Nov 15 untagged URL record and a Nov 17 payload (245c4870…) sit alongside the tagged Oct 5 delivery; keep the two separated.

### vcc-data[.]bond
- Record: [4059062 — www[.]vcc-data[.]bond/Stb/Retev.php (2026-11-07, offline)](https://urlhaus.abuse.ch/url/4059062/)
- Note: Youngest record in the set at collection, two weeks old. Carries the vcc-library tag, tying it to vcc-library[.]uk.

### pubshierstext[.]top
- Record: [3619735 — /Stb/Retev.php (offline)](https://urlhaus.abuse.ch/url/3619735/)
- Note: Same Retev.php path as the .cy cluster; still resolving behind Cloudflare.

### vcc-library[.]uk
- Record: [3697097 — /Stb/Retev.php (offline, reporter juroots)](https://urlhaus.abuse.ch/url/3697097/)
- Note: Upgraded from a triage lead to its own DarkSideRAT-tagged URLhaus record. Sibling of vcc-data[.]bond.

### frozi[.]cc
- Record: [3609122 — /Stb/Retev.php](https://urlhaus.abuse.ch/url/3609122/)
- Record: [3607894 — /Stb/Retev.php](https://urlhaus.abuse.ch/url/3607894/)
- Record: [3588886 — /Stb/Retev.php](https://urlhaus.abuse.ch/url/3588886/)
- Record: [3582116 — /Stb/Retev.php](https://urlhaus.abuse.ch/url/3582116/)
- Note: Four DarkSideRAT-tagged records, the most-retired host in the set (tags include payload, txt, txt-to-exe).

### zetolacs-cloud[.]top
- Record: [3482061 — /Stb/Retev.php (exe, reported by abuse_ch)](https://urlhaus.abuse.ch/url/3482061/)
- Note: Direct DarkSideRAT record; tied to sample f63ee52c… as a historical delivery.

### i-slept-with-ur[.]mom
- Record: [3697098 — /Stb/Retev.php (offline, reporter juroots)](https://urlhaus.abuse.ch/url/3697098/)
- Note: Same reporter and same /Stb/Retev.php path as vcc-library[.]uk.

### elpolacodelsur1[.]duckdns[.]org
- Record: [3823230 — sostener.vbs (2026-04-16)](https://urlhaus.abuse.ch/url/3823230/)
- Record: [3823225 — andre.vbs (2026-04-16)](https://urlhaus.abuse.ch/url/3823225/)
- Note: Part of the elpolaco dropper cluster (reporter BlinkzSec, ua-wget tag). Resolves to a different IP than its siblings.

### elpolacodelsur2[.]duckdns[.]org
- Record: [3823232 / 3823217 — andre.vbs · sostener.vbs (2026-04-16)](https://urlhaus.abuse.ch/url/3823232/)
- Record: [www. alias: 3823209 / 3823206](https://urlhaus.abuse.ch/url/3823209/)
- Note: Shares IP 186.169.50.58 with elpolaco3, sostexampp and both www. aliases.

### elpolacodelsur3[.]duckdns[.]org
- Record: [3823226 / 3823218 — andre.vbs · sostener.vbs (2026-04-16)](https://urlhaus.abuse.ch/url/3823226/)
- Record: [www. alias: 3823229 / 3823222](https://urlhaus.abuse.ch/url/3823229/)
- Note: Shares IP 186.169.50.58 with elpolaco2 and sostexampp.

### sostexampp[.]duckdns[.]org
- Record: [3626692 — sostener.vbs](https://urlhaus.abuse.ch/url/3626692/)
- Record: [3626690 — andre.vbs](https://urlhaus.abuse.ch/url/3626690/)
- Note: Cross-tagged RemcosRAT as well as DarkSideRAT; same dropper filenames as the elpolaco trio.

### risesmp[.]net
- Note: Remains excluded: XMRig false-positive per dossier v1. Kept visible so it is not re-added by accident.

## Exclusions

- `risesmp[.]net` is retained as a **disputed exclusion**: an ANY.RUN report associates it with XMRig mining, not DarkSideRAT. It stays out of the confirmed set so it is not re-added by accident.

## Confidence notes (from dossier v1, 2026-11-22)

- **High**: a directly accessible threat-feed record supports the malicious URL or family tag. This does not prove ownership or operator identity.
- **Medium**: prior feed or sandbox leads that still need exact record revalidation (frozi[.]cc, zetolacs-cloud[.]top, dhszo[.]darkside[.]cy redirect relationship).
- **Low**: sandbox-only leads without independent family attribution (vcc-library[.]uk-era PowerShell lead; retained as the Triage-lead hash in `hashes.md`).
- URLhaus itself cautions that a listed host may be compromised rather than purpose-built for malware.

## Wave-2 intel: the LuckywareReverse set (added 2026-12-17)

The Luckyware alias research (see `luckyware.md`) ships a YARA string block covering additional C2 and delivery infrastructure. Ten domains and one IP are new to this registry. Evidence level for all of them: **community intel, not independently corroborated** - a row is here because the ruleset names it, not because a feed record or sandbox report has been pulled for it. DNS state was checked live at add time.

| Domain | Status | Role | DNS at add time (2026-12-17) | Evidence |
| --- | --- | --- | --- | --- |
| `nuzzyservices[.]com` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |
| `balista[.]lol` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |
| `phobos[.]top` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |
| `phobosransom[.]com` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |
| `luckyware[.]co` | live · single A record | Alias-registered domain | 103.224.182.215 | LuckywareReverse YARA set |
| `luckyware[.]cc` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |
| `i-like[.]boats` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |
| `luckystrike[.]pw` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |
| `krispykreme[.]top` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |
| `vcc-redistrbutable[.]help` | dead · NXDOMAIN | C2 / delivery (YARA set) | NXDOMAIN | LuckywareReverse YARA set |

Notes:

- `vcc-redistrbutable[.]help` (misspelled "redistrbutable") fits the operator's `vcc-` naming family alongside `vcc-data[.]bond` and `vcc-library[.]uk`.
- `phobos[.]top` and `phobosransom[.]com` share naming with the separate Phobos ransomware family; recorded as a naming hazard, not a Phobos link.
- `luckyware[.]co` resolves to a single A record (103.224.182.215), not the family's usual Cloudflare pair; hosting has not been characterized.
- The nine already-tracked strings in the set (`devruntime[.]cy`, `zetolacs-cloud[.]top`, `frozi[.]cc`, `exo-api[.]tf`, `darkside[.]cy`, `dhszo[.]darkside[.]cy`, `pee-files[.]nl`, `vcc-library[.]uk`, `i-slept-with-ur[.]mom`) stay in the main table above.
- `risesmp[.]net` is also in the YARA set but **stays a disputed exclusion** here (XMRig false-positive); see the exclusions section.
- `luckyware[.]co` and `luckyware[.]cc` are added to the block watchlist as alias-registered domains; corroboration pending.

IPs named by the set:

- `188.114.96.11` - a Cloudflare anycast edge (188.114.96.0/24). Shared edge infrastructure, never host attribution; the project's PC watcher deliberately does not watch shared Cloudflare edges because of false positives, so this IP is recorded but not connection-watched.
- `91.92.243.218` - already tracked as the apex's historical IP; the YARA set independently names it.
