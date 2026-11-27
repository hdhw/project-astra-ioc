# DarkSideRAT client: botnet connection analysis

Question: do infected DarkSideRAT clients connect into a botnet?
Answer from the fresh-build decompile (Ghidra, 107 functions, sample 5c855a9a...e48, 2026-11-27): yes, the client is built to enroll into the darkside operator infrastructure, but this 89 KB binary is the loader stage, not the command node.

## Evidence

**C2 contact (FUN_140008694)**
- Hardcoded C2 `darkside.cy`, decoded from XOR'd immediates (key in .data at 0x1400129e8/0x140012a90).
- C2 resolution runs over DNS-over-HTTPS: `https://dns.google/resolve?name=` with `Accept: application/dns-json`, parsing the `"data":"` JSON field for the answer IP. Deliberate evasion of local DNS logging; plaintext HTTP to the resolved C2.

**Bot enrollment (FUN_14000a598 + FUN_1400082dc/1400095a0)**
- A second WININET flow fetches `/get_stub.php?id=<ID>` from the C2: the stage-2 gate.
- The `<ID>` is generated from two 32-character alphabets (`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdef...` and the lowercase variant): per-bot identification at the gate.

**Pre-flight anti-analysis (FUN_14000a598)**
- Host mutex `Global\PFNX_Side`.
- Display-adapter string checks (`Microsoft Basic Render`, sandbox/VM decoy strings) before any network action.

**Deployment machinery**
- `NtManageHotPatch`, `NtQueryInformationProcess`, `ZwQueryVirtualMemory` resolved at runtime from ntdll, for planting the fetched stage 2.

## What is NOT in this binary

No Sleep-polling loop, no command dispatcher, no persistence writes, no classic VirtualAlloc/WriteProcessMemory calls. The interactive botnet command channel lives in the stage-2 stub the gate serves, which was not recovered.

## Verdict

Enrollment: yes. The client beacons to the operators' gate with a generated bot ID and collects a per-client payload. Ongoing command-and-control: lives in stage 2, not proven from this binary alone.

Static analysis only; nothing was executed.
