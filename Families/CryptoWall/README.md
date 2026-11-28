<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# CryptoWall

> The 2013-2014 ransomware that briefly led the field on sheer
> distribution muscle. (Dell SecureWorks CTU)

## Overview

- **Aliases:** CryptoWall; possible relation to the Tobfy family
- **Category:** Ransomware
- **Platform:** Windows
- **First known appearance:** Distributed since at least early
  November 2013; well known by Q1 2014; renamed CryptoWall in early
  May 2014
- **Tracking classification:** Reference dossier

## Technical profile

Dell SecureWorks CTU analyzed the family in late February 2014,
finding it had been distributed since at least early November 2013.
The malware's name was changed to CryptoWall in early May 2014. While
neither the malware nor its infrastructure was as sophisticated as
CryptoLocker's, the threat actors demonstrated longevity and
proficiency in distribution; similarities with the Tobfy family
suggest the same or related actors (Sophos-hosted CTU analysis).

## Capabilities and behavior

By mid-March 2014 CryptoWall had emerged as the leading
file-encrypting ransomware threat, and CTU considered it the largest
and most destructive ransomware threat on the internet at the time of
publication. Higher average ransom amounts and the technical barriers
ordinary consumers faced obtaining bitcoins likely contributed to its
more modest financial success relative to
[CryptoLocker](../CryptoLocker/); the operators likely lacked a
sophisticated cash-out and laundering operation comparable to the
GameOver ZeuS crew.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox.

## Detection and analysis

The CTU analysis is a period piece worth keeping for its distribution
economics argument, which still explains modern mass-market ransomware
like [StopDjvu](../StopDjvu/).

## References

1. Dell SecureWorks CTU, "CryptoWall Ransomware Threat Analysis"
   (2014-08-27, hosted by Sophos)

## Last reviewed

2026-11-28
