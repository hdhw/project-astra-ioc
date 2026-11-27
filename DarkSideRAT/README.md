# DarkSideRAT

## Domains

| Domain | Evidence | Notes |
| --- | --- | --- |
| `darkside.cy` | confirmed family infrastructure | Cloudflare-fronted, WHOIS privacy, flagged phishing (Gridinsoft 1/100, vendor blacklists); apex page shows a "Suspected phishing site" takedown notice |
| `api.darkside.cy` | household guard rule | subdomain of the confirmed family apex |
| `dhszo.darkside.cy` | inferred via public ANY.RUN sandbox report (phishing-ml tag) | family attribution comes from the sandbox report, not an abuse.ch IOC set |

Blocked at the household DNS guard since 2026-11-23.

## Sample hashes

21 of the 25 DarkSideRAT samples listed on abuse.ch MalwareBazaar, pulled
2026-11-22. Full set requires an abuse.ch API key. See `sha256-samples.txt`.

## Gaps

- abuse.ch shows 25 samples for the family but publishes 0 domains / 0 IPs /
  0 URLs under its DarkSideRAT sets.
- ThreatFox had 0 IOCs under `win.darkside_rat` and `win.darksiderat`
  as of the 2026-11-22 pull.
