<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Lumma

Defensive reference for the Lumma Stealer family from **project astra**.
Compiled 2026-11-28 from cited public sources. Static analysis only; no
binaries are hosted here.

## At a glance

| | |
| --- | --- |
| Type | C-language infostealer, malware-as-a-service |
| Also known as | LummaC2 |
| Developer | "Shamel" (alias "Lumma") per Malpedia attribution |
| Malpedia | [win.lumma](https://malpedia.caad.fkie.fraunhofer.de/details/win.lumma) |
| Status | Active again at scale in 2026 after the May 2025 takedown |

## What it is

An infostealer sold by subscription on Russian-speaking forums since at least
August 2022. It targets cryptocurrency wallets and 2FA browser extensions
first, then harvests browser passwords, autofill, cards and files. Stolen
session cookies and tokens matter most: reusing a valid session inherits the
authentication, which is how stealer logs defeat MFA.

## The takedown and the comeback

May 2025: Microsoft's Digital Crimes Unit, with the DOJ, Europol EC3 and
Japan's JC3, seized roughly 2,300 domains and the central C2 under a court
order (N.D. Ga.). Microsoft counted 394,000 infected Windows devices between
2025-03-16 and 2025-05-16.

The comeback is documented, not speculative: Red Canary saw distribution
resume strongly by July 2025; ESET recorded detections falling 86% across the
second half of 2025 before collapsing near zero by October, and Bitdefender
confirmed in February 2026 that infrastructure was rebuilt and distribution
resumed, concentrated in India with secondary activity in the US and Europe.
HPE Aruba noted in January 2026 that Microsoft was tracking at least six
distinct versions built since the disruption.

Reported pricing (third-party reports, October 2026; not verified): about
$250/month standard, $500 to $1,000/month premium, around $20,000 for source
access.

## Delivery

ClickFix is the signature: fake CAPTCHA or "human verification" pages telling
the victim to press Win+R, paste a pre-copied command and hit Enter, which
runs a PowerShell downloader. Also cracked software, malicious ads and
compromised websites.

## Astra triage notes

- Takedowns hit infrastructure, not the service: code, affiliate base and
  demand survived. Expect domain churn as the IOC to track, not a single C2.
- When intake samples arrive, recover the panel URL and build ID from config;
  compare against post-takedown versions before attributing to "original"
  infrastructure.

## References

1. Malpedia, Lumma family page
2. Shattered, Lumma Stealer Returns (2026-06-14)
3. Tech Insider, Lumma Stealer Survives 2 Takedowns (2026-07-19)

## Last reviewed

2026-11-28
