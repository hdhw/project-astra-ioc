<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# Winnti

> The backdoor behind the Winnti Group, first documented inside gaming
> companies in 2011. (Kaspersky Securelist, Malpedia)

## Overview

- **Aliases:** Winnti (Malpedia: win.winnti), aka BleDoor, JUMPALL,
  RbDoor, Pasteboy
- **Category:** Backdoor, APT tooling
- **Platform:** Windows (32-bit and 64-bit)
- **First known appearance:** Research began autumn 2011 (Kaspersky)
- **Attribution:** Malpedia lists APT17 as an actor
- **Tracking classification:** Reference dossier

## Technical profile

Kaspersky's ongoing research (begun autumn 2011) documented a
Chinese-origin hacking group named Winnti conducting targeted attacks
against private companies worldwide, with incidents investigated by
HBGary at an American video game production company. Similar 32-bit and
64-bit backdoors were grouped into one family; Symantec supplied the
name, which Kaspersky kept as Backdoor.Win32(Win64).Winnti. Kaspersky
divides the tool's variants into two generations, 1.x and 2.x.

## Capabilities and behavior

The Winnti backdoor is the group's favorite tool and has evolved across
generations. The second generation (2.x) was used in an investigated
attack where the victim interrupted data transfer and isolated
infections in the corporate network. Usage of the PlugX backdoor was
also observed alongside it (see [PlugX](../PlugX/)).

## MITRE ATT&CK

No ATT&CK mapping verified from the sources reviewed this pass.

## Indicators of Compromise

No hash values verified from the sources reviewed this pass. Feed of
record: abuse.ch MalwareBazaar and ThreatFox for the win.winnti tag.

## Detection and analysis

Note the naming hazard: "Winnti" names both the backdoor family and the
actor group, and Malpedia carries no family description, so treat
attribution claims carefully. See [ShadowPad](../ShadowPad/) for tooling
linked to overlapping groups.

## References

1. Kaspersky Securelist, "Winnti. More than just a game" (2013-04-11)
2. Malpedia, Winnti family page

## Last reviewed

2026-11-28
