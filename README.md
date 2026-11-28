# project-astra

IOC repository for malware families tracked under project astra, an ongoing
independent threat-intelligence project. Every artifact here is defensive:
hashes, domains, configuration details and behavioral notes from static
analysis. No malware, no binaries, no working source, and no buildable
payloads are hosted in this repository.

## Families

Everything lives under [`Families/`](Families/). The full index, with status
per family, is in [`Families/README.md`](Families/README.md). In short:

- **RAT**: DarkSideRAT, RATon, XWorm, AsyncRAT, njRAT, Remcos
- **Infostealer**: Lumma, RedLine, Vidar
- **Ransomware**: LockBit, STOP/Djvu

DarkSideRAT and RATon carry first-party astra analysis; the other nine are
reference dossiers built from cited public sources.

## Method

- Static analysis only; samples are never executed.
- Hashes are taken from first-party analysis or cited public trackers.
- Live reads of infrastructure are dated in the notes.

## Disclaimer

Intelligence is provided as-is for defensive use. Attribution notes state
their evidence level; where a link is inferred rather than confirmed, the
note says so.

## Families (reference wave 2, 2026-11-28)

RATs: QuasarRAT, VenomRAT, DcRat, DarkComet. Stealers/grabbers: BlankGrabber, StealC, Rhadamanthys. Ransomware: Chaos, Phobos.
