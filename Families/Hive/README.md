<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Hive

> Ransomware-as-a-service outfit the FBI spent months inside before
> seizing its servers in January 2023. (Wikipedia, Malpedia)

## Overview

- **Aliases:** Hive (Malpedia: win.hive)
- **Category:** Ransomware, RaaS
- **Platform:** Windows
- **First known appearance:** June 2021; shut down January 2023
- **Tracking classification:** Reference dossier

## Technical profile

A ransomware-as-a-service operation active between June 2021 and January
2023 that attacked mainly public institutions (Wikipedia). Per the FBI,
it functioned as affiliate-based ransomware, compromising business
networks through phishing emails with malicious attachments and using
RDP once a network was infiltrated. TTPs varied widely, complicating
defense and mitigation.

## Capabilities and behavior

By August 2021 Hive had attacked at least 28 US healthcare organizations
(ZDNet via Wikipedia). A CISA advisory issued November 2022 noted the
group had victimized over 1,300 companies globally since June 2021 and
collected approximately USD 100 million in ransom payments. In February
2022, researchers at Kookmin University in South Korea found a
vulnerability in Hive's encryption algorithm allowing master-key
recovery and victim decryption.

## Law enforcement and takedown

In July 2022 the FBI infiltrated Hive, worked with victims to identify
targets, and after court orders and search warrants seized Hive's
digital infrastructure. In January 2023, following a joint US-German
investigation involving 13 law enforcement agencies, the US announced
the seizure that effectively shuttered the operation; the State
Department added a USD 10 million bounty for information linking Hive
to a foreign government.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.hive tag;
CISA's AA22-320A advisory carries the campaign detail.

## Detection and analysis

The Kookmin decryption work makes post-incident recovery a live branch
for Hive victims: check samples against the published master-key
research before assuming data is unrecoverable. See
[ALPHV](../ALPHV/) and [Conti](../Conti/) for the same RaaS era.

## References

1. Wikipedia, "Hive (ransomware)" (retrieved 2026-11)
2. Malpedia, Hive family page

## Last reviewed

2026-11-28
