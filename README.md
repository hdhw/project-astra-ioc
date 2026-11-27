# project-astra

IOC repository for malware families tracked under project astra, an ongoing
independent threat-intelligence project. Every artifact here is defensive:
hashes, domains, configuration details and behavioral notes from static
analysis. No malware, no binaries, no working source, and no buildable
payloads are hosted in this repository.

## Families

| Folder | Family | Status |
| --- | --- | --- |
| [`DarkSideRAT/`](DarkSideRAT/) | DarkSideRAT (darkside.cy infrastructure) | tracking |
| [`ratonrat/`](ratonrat/) | RATon ("W Raton") builder kit | tracking |

## Method

- Static analysis only; samples are never executed.
- Hashes are taken from first-party analysis or cited public trackers.
- Live reads of infrastructure are dated in the notes.

## Disclaimer

Intelligence is provided as-is for defensive use. Attribution notes state
their evidence level; where a link is inferred rather than confirmed, the
note says so.
