<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Belonard

> Trojan.Belonard hijacked Russian game-server lists, poisoning
> players through their own server browser. (Kaspersky via Malpedia)

## Overview

- **Aliases:** Trojan.Belonard (Malpedia: win.belonard)
- **Category:** Trojan / spreader
- **Platform:** Windows
- **Tracking classification:** Reference dossier

## Technical profile

Once set up in the system, Trojan.Belonard replaces the list of
available game servers in the game client and creates proxies on the
infected computer to spread the trojan; as a rule the proxy servers
show a lower ping, so other players see them at the top of the list.
By selecting one of them, a player is redirected to a malicious server
where their computer becomes infected (Kaspersky, via Malpedia,
2019-03-11).

## Capabilities and behavior

Peer-to-peer spread through game-server listings and proxies, turning
a game client's own server browser into the delivery channel.

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.belonard tag.

## Detection and analysis

A niche but instructive delivery: any client-side "server list" is an
injection surface. See [Mozi](../Mozi/) for the other P2P spreader in
the catalog.

## References

1. Malpedia, Belonard family page (Kaspersky summary, 2019-03-11)

## Last reviewed

2026-11-28
