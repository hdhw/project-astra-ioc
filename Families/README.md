# Families

Index of malware family dossiers under project astra. Two families carry
first-party astra analysis (static sample work and live infrastructure reads
from our own investigation); the rest are reference dossiers compiled from
cited public sources, ready to absorb first-party samples as intake allows.

| Family | Category | Status | Dossier |
| --- | --- | --- | --- |
| DarkSideRAT | RAT | first-party tracking | [DarkSideRAT/](DarkSideRAT/) |
| RATon ("W Raton") | RAT / builder kit | first-party tracking | [RATon/](RATon/) |
| XWorm | RAT | reference dossier | [XWorm/](XWorm/) |
| AsyncRAT | RAT | reference dossier | [AsyncRAT/](AsyncRAT/) |
| njRAT | RAT | reference dossier | [njRAT/](njRAT/) |
| Remcos | RAT | reference dossier | [Remcos/](Remcos/) |
| Lumma | infostealer | reference dossier | [Lumma/](Lumma/) |
| RedLine | infostealer | reference dossier | [RedLine/](RedLine/) |
| Vidar | infostealer | reference dossier | [Vidar/](Vidar/) |
| LockBit | ransomware | reference dossier | [LockBit/](LockBit/) |
| STOP/Djvu | ransomware | reference dossier | [STOP-Djvu/](STOP-Djvu/) |

"First-party tracking" means hashes, domains and config details recovered from
samples we analyzed ourselves. "Reference dossier" means the page states only
what cited public sources support, with dates; it grows IOC feeds when our own
samples arrive.

Rules shared by every dossier:

- Static analysis only; samples are never executed.
- No malware, no binaries, no working source, no buildable payloads.
- Every dated claim names its source; live infrastructure reads are dated.
