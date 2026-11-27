# User-Agent analysis: RATon and DarkSideRAT clients

Claim (third-party): the malware uses old and outdated user agents.
Verdict from the decompiles: true for RATon, and DarkSideRAT is worse in a different way: its UA is hardcoded and nonstandard, so it is a fixed signature.

## RATon client (ILSpy C# sources)

**DDoS module (DDOSHandler.cs)** — a hardcoded pool of five UAs from late 2023:
- `Chrome/120.0.0.0` (Windows 10)
- `Chrome/119.0.0.0` (macOS 10_15_7)
- `Firefox/119.0` (rv:109.0, Windows 10)
- `Chrome/118.0.0.0` (Linux x86_64)
- `Safari iOS 17.0` (Version/17.0 Mobile/15E148)

As of November 2026, current Chrome is ~140+, Firefox ~135+: every flood request goes out with a UA roughly three years stale, which stands out to any server logging UA versions.

**General downloader (HandlePacket.cs:703)** — `Chrome/136.0` (mid-2025): stale by ~18 months.

**Builder update checker (UpdateChecker.cs)** — custom `RatonUpdater/1.0`; not impersonating a browser, so no staleness issue.

**Roblox stealer (RobloxSession.cs)** — collects the victim's real WebView user agent from `%LOCALAPPDATA%\Roblox\LocalStorage\appStorage.json` and ships it to the operator alongside DPAPI-decrypted `RobloxCookies.dat` contents and account fields (UserId, Username, DisplayName, CountryCode, BrowserTrackerId). It does not make requests with the victim's UA; it reports it, so the operator can reuse the session convincingly.

## DarkSideRAT client (Ghidra, fresh build 5c855a9a...e48)

The UA is XOR-decoded at runtime from immediates but never varies between bots or over time:

`Mozilla/5.0 (Windows NT 10.0; Win64; x64) GodzillaLOL`

- Windows NT 10.0 is the current version number (Win10/11 both report it), so not "old" in the version sense.
- But no Chrome, Gecko or Safari tokens at all, and a literal `GodzillaLOL` suffix: no real browser produces it.
- Every DNS-over-HTTPS lookup to dns.google carries this exact string: a reliable family signature for network detection.

Static analysis only; nothing was executed.
