<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# BlankGrabber

Defensive reference for the BlankGrabber family from **project astra**.
Compiled 2026-11-28 from cited public sources. Static analysis only; no
binaries are hosted here.

## At a glance

| | |
| --- | --- |
| Type | Open-source Python infostealer, free on GitHub |
| Exfiltration | Discord and Telegram webhooks |
| ANY.RUN tag | blankgrabber / stealer |
| Status | Original repo inactive (author withdrew); maintained forks active |

## What it is

A free, open-source infostealer written in Python, which makes it the entry
point of the skid tier: anyone can build it and anyone can fork it. It
targets browser login credentials, passwords, cookies, browsing history and
autofill, Discord tokens, Telegram sessions and crypto wallets. Exfiltration
rides Discord and Telegram webhooks, so the IOC story is webhook endpoints
and their host infrastructure rather than a rented panel.

## Delivery

Unlike the big commercial stealers, phishing email is rare. The documented
pattern: disguised as software for gamers, hosted on GitHub and similar
platforms, sometimes planted inside otherwise legitimate repositories, and
passed around by direct message on Discord. Because it is Python, attackers
also abuse the Python Package Index by uploading malicious packages carrying
it.

## Astra triage notes

- Forks mean the code drifts constantly; classify on the data-collection
  class structure and webhook exfil pattern, not on exact strings.
- Webhook URLs (discord.com/api/webhooks/... and equivalents) are the
  durable IOC: recover them from recovered configs and feed ThreatFox.

## References

1. Socket, Blank Grabber Python package steals Discord and Telegram data (2024-01-09)
2. ANY.RUN, Blank Grabber malware overview (2024-04-11)

## Last reviewed

2026-11-28
