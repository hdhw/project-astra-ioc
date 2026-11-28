# Sample analysis: user-built DarkSideRAT build

Static analysis of a 97.5 KB PE32+ x64 family build (MSVC 2022, compiled timestamp 2026-07-14 21:10:10 UTC, which predates the campaign window and should not be anchored on). Config strings were recovered by a XOR key-recovery sweep over the `.rdata` section: **54 unique strings across 784 candidate keys, 22 config-grade**. All config strings are XOR-obfuscated and reconstructed at runtime; there is no plaintext config in the file.

The same file was submitted to Recorded Future Triage on 2026-11-23 (public submission `261123-dc2n4ahy3y`): family verdict **DarkSideRAT** (tags `darksiderat`, `trojan`), static score **10/10**, YARA rule `family_darksiderat` with 1 IoC hit. Two behavioral tasks (Win10 2004 x64 and Win11 LTSC 2024 x64) both scored 1/10: no config extracted, no signatures hit, no downloads.

| Indicator | Value | Recovery | Note |
| --- | --- | --- | --- |
| C2 domain (confirmed) | `darkside[.]cy` | XOR-unwrapped from the sample's .rdata | Hardcoded into the payload config. The apex domain is now evidence-backed, not researcher-attributed. |
| C2 protocol | `http:// (no https string in the build)` | XOR-unwrapped config string | C2 traffic runs over plaintext HTTP. |
| Stage-2 gate path | `/get_stub.php?id=` | XOR-unwrapped config string | A second download path, distinct from the /Stb/Retev.php dropper path in the URLhaus records. The downloaded stub is signature-checked before use. |
| User-Agent fingerprint | `Mozilla/5.0 (Windows NT 10.0; Win64; x64) GodzillaLOL` | XOR-unwrapped config string | Distinctive UA suffix — a strong retro-hunt token for log and proxy sweeps. |
| Host mutex | `Global\PFNX_Side` | XOR-unwrapped config string | Global mutex created at runtime: single-instance guard and a host artifact to sweep for. |
| C2 resolution | `https://dns.google/resolve?name= + JSON data field` | XOR-unwrapped config strings | Resolves the C2 via DNS-over-HTTPS (evades local DNS logging), caches the answer, falls back to direct IP if the domain fails. |
| Builder markers | `//BUILDID · //OWNERID` | XOR-unwrapped config strings | Template markers the builder replaces; likely feed the id= parameter of the gate. |
| Native capability set | `ntdll.dll · NtQueryInformationProcess · ZwQueryVirtualMemory · NtManageHotPatch` | XOR-unwrapped strings | Dynamically resolved NT APIs. NtManageHotPatch points at hotpatch-based injection, a Windows 11-era technique. |
| Build / debug markers | `[DBG] console strings · AllocConsole · Microsoft Basic Render` | XOR-unwrapped strings + import table | Debug console build; also checks the display adapter string. The [DBG] lines document the whole connection flow: resolve, cache, connect, download, verify, inject. |
| ID generation | `Two 32-character A-Za-z alphabets` | XOR-unwrapped strings | Used to generate bot and build identifiers. |
| Sample fingerprint | `PE32+ x64 · MSVC 2022 · 97.5 KB · imports WinINet, Crypt32 (CryptStringToBinaryA), WS2_32, DXGI · PE timestamp 2026-07-14 21:10:10 UTC` | Static PE parsing | Timestamp predates the Oct-Nov campaign window — stale builder stamp, do not anchor on it. |
| Analysis hash | `Sample.exe sha256 39588f1bb49c23ced88d69b84aa3295d63773536a650ff49717889d1c0e28db9 · zip a2be3c934d3d2157b40990b67f1109139b9f7a37fb17095756b6de0cf524f7df` | computed this session | User-built sample from this investigation. Static analysis only; nothing executed. |
| Strings recovered | `54 unique strings across 784 candidate keys (22 config-grade)` | XOR key-recovery sweep over .rdata | All config strings are XOR-obfuscated and reconstructed at runtime; no plaintext config in the file. |
| Triage family verdict | `Family: DarkSideRAT · tags darksiderat + trojan · score 10/10 static` | Recorded Future Triage submission 261123-dc2n4ahy3y (2026-11-23) | Independent third-sandbox confirmation of the family attribution; YARA rule family_darksiderat, 1 IoC hit. |
| Triage behavioral runs | `Win10 2004 x64 (PID 3968) + Win11 LTSC 2024 x64 (PID 3452): both scored 1/10` | Recorded Future Triage 2:30 behavioral tasks | Ran from C:\Users\Admin\AppData\Local\Temp\Sample.exe on both machines. No malware config extracted, no signatures hit, no downloads. |
| Sandbox C2 gap | `No darkside[.]cy traffic observed on any sandbox` | Triage behavioral + ANY.RUN task 4b3304b3 | Only outbound traffic was c[.]pki[.]goog CRL fetches (benign Windows PKI). The C2 handshake (/Stb/Retev.php or /get_stub.php) never fired on Win7, Win10 or Win11 - the gate stays locked or is choosy about its host. |
| Triage public corpus | `darkside[.]cy: 13+ public reports Dec 2025-Nov 2026 · dhszo[.]darkside[.]cy: 27+ reports Nov 2025-Aug 2026` | Triage public report search | Discovery scans mostly, scores 3-10; several tagged phishing + genericcloudflare, google-brand phishing at score 10. Neither domain carried a by-hash sample analysis before this submission. |

## Sandbox C2 gap

No darkside[.]cy traffic was observed on any sandbox run (Triage behavioral tasks plus ANY.RUN task 4b3304b3). The only outbound traffic was benign Windows PKI CRL fetches (`c[.]pki[.]goog`). The C2 handshake (the /Stb/Retev.php dropper path or the /get_stub.php gate) never fired on Win7, Win10 or Win11 in those runs: the gate stayed locked or is choosy about its host.

Public Triage corpus context: darkside[.]cy has 13+ public reports (Dec 2025 → Nov 2026) and dhszo[.]darkside[.]cy has 27+ (Nov 2025 → Aug 2026), mostly discovery scans scored 3-10, several tagged phishing with google-brand phishing at score 10. Neither domain carried a by-hash sample analysis before the submission above.

Handling: research only, nothing executed, nothing detonated by the investigators.
