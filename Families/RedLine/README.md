<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# RedLine

Defensive reference for the RedLine Stealer family from **project astra**.
Compiled 2026-11-28 from cited public sources. Static analysis only; no
binaries are hosted here.

## At a glance

| | |
| --- | --- |
| Type | .NET infostealer, malware-as-a-service |
| First seen | 2020 (Proofpoint) |
| Malpedia | [win.redline_stealer](https://malpedia.caad.fkie.fraunhofer.de/details/win.redline_stealer) |
| Status | Active 2026 mostly through repackaged and legacy builds |

## What it is

For several years one of the most widely distributed infostealers, sold as a
turnkey MaaS product on forums and Telegram rather than centrally operated.
Its logs feed credential markets. Beyond browser and credential theft it
uploads and downloads files, executes commands and periodically reports
system information, so it edges into RAT territory.

ESET's backend analysis (2024-11-08) described affiliate panels that are
heavily packed and virtualized; an older panel build was only protected with
.NET Reactor, which is what made their teardown possible. April 2024 builds
used LuaJIT bytecode to hide malicious strings.

## The takedown

2024-10-28: Dutch National Police, with the FBI, Eurojust and partners,
seized the RedLine operation and its clone META. The DOJ unsealed charges
against Maxim Rudometov as a developer/administrator (reward later raised to
up to $10 million); two suspects were arrested in Belgium and an alleged
conspirator, Hambardzum Minasyan, was extradited to the US.

## Astra triage notes

- Malpedia's standing warning is the operative one for attribution: samples
  seen after the takedown should be checked against cracked or leaked
  builders before attributing them to the original operation.
- Repackaged legacy builds mean old YARA rules still bite; new builds need
  config extraction (C2, build ID) to tie to a live panel.

## References

1. Malpedia, RedLine Stealer family page
2. ESET / WeLiveSecurity, Life on a crooked RedLine (2024-11-08)
3. FortiGuard Labs, Redline Stealer profile (2026 status)

## Last reviewed

2026-11-28
