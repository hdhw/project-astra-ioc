<p align="center"><img src="../assets/logo.png" width="140" alt="project astra"></p>

# RATon ("W Raton")

Windows RAT builder kit, distributed as a password-protected zip
(`RatonButCooler.zip`, password `raton`) via gofile. Builder is a .NET 4.7.2
WinForms/WebView2 app; clients are .NET assemblies speaking a Quasar-style
MessagePack protocol.

## Builder kit hashes

| File | SHA-256 |
| --- | --- |
| RatonButCooler.zip | `9aeb2df45dc12be8a84804fc2061f9c4440b41caf61cf30bf48ac42acf45f7ec` |
| Raton.exe (builder) | `17b707221e6193ffeb3551814847309c9ea1e3c43d13529199b7ddf5c82da120` |
| Builder/Client.exe | `af8e72ffc1e03d9e6550d81c08bdb607180bcaebde56d08996aaa229981a9028` |
| Builder/clientForCrypters.exe | `fddc0621273802777acd47c5b732be8b5ca1a48daba0a294d26cb173c5a1f12e` |
| Builder/clientForNull.exe | `f0dfca5f3c4aab524b28691fe068a7a5e89c73603581f32bdd597b652ac9e965` |
| DONOTDELETE/Commands.dll | `cc3bda4bca94c9945cd2d41787573bb463a381df6b0282883b31bb22f825028f` |
| MessagePackLib.dll | `0d10269ef6e07a7bc18f80a4178dca6d384c0f08fff150b9ea3bf2083bc69360` |

## Build-config mechanism

The client templates ship with placeholder config strings `silly1` through
`silly23` (no silly12 or silly19). At build time the builder patches these to
real values in a fixed order: key, port, host, startup flag, misc flags,
message-box strings, icon, contact URL, mutex/name. A build differs from its
template only in those patched bytes plus assembly metadata.

## Observed build (static only; built in a sandbox, never run on a device)

- Sample.exe sha256 `c9bcf528db44a0e167068e3facc476a5c72e0f2d1ee820532fa66ad6f7d3023e`,
  md5 `939d8352f8a08957d33f1c4903f597dd`, 2,506,240 bytes
  (same size as clientForCrypters.exe; 60,806 bytes patched)
- Stamped config: C2 `85.203.46.34:444`, auth key `Bxvkh6IqqT31L0CjTZmF4ep`,
  startup persistence enabled, builder defaults otherwise
  (t.me/sillyisafed, message-box defaults, "Infected")
- 85.203.46.34: Datacamp Limited / AS212238 (CDNEXT77), London, UK;
  reverse DNS empty; flagged proxy+hosting; no public reputation hits at
  time of writing (2026-11-27). Not the builder backend and not raton.fun.
- Unverified statically: whether the C2 at that address is live, and exactly
  what executes on install on real hardware.

## Behavioral notes (static)

Builder: license backend login (X-Raton-Key / X-Session-Token), update check,
anti-piracy (blocked.json), HWID/username/device-id handoff. WebView2 profile
in the kit was packaged from `C:/Users/Cristian/Desktop/Raton`.

Client: keylogger, screenshot, clipboard, cookies and passwords (Firefox
included), Telegram session stealer, Epic Games stealer, hosts-file tampering,
Defender exclusions via hidden PowerShell, anti-VM checks, watchdog
persistence (3s restart loop), SOCKS5/HTTP proxy server, dnSpy anti-debug
string, geo-lookup APIs, MessagePack C2.

Attribution: domain feed github.com/sillycs/current-raton-domain (live read
2026-11-26 pointed at raton.fun); seller/support Telegram t.me/ratonaccesstool.

## References

First-party dossier: all findings are project astra's own static analysis. Cross-cluster evidence lives in this folder's own files (domains.md, hashes.md, sample-analysis.md); external tracker reads are dated in place.

## Last reviewed

2026-11-28
