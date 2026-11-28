# RATon client: botnet connection analysis

Question: do infected RATon clients connect into a botnet?
Answer from the decompiled client (ILSpy, C# sources): yes, unambiguously. The client is a persistent reverse-connection bot.

## Evidence

**Reverse TLS channel to the operator (Client.Raton/Supervisor.cs)**
- `ResolveHostAndPort()` reads host and port straight from the built-in config (`Config.ht` / `Config.pt`), accepting bare host, host:port, IPv6 `[h]:p` and http(s)-prefixed forms.
- `OpenConnection()` resolves DNS (IPv4 sorted first), connects with a 45 s timeout, then upgrades to TLS 1.2 (`AuthenticateAsClient`), with TCP keepalive (10 s time / 3 s interval).
- An outer `while (!token.IsCancellationRequested)` loop wraps the whole session: after disconnect it goes straight back to `Connecting` and retries up to 8 attempts with exponential backoff (`ConnectRetryBaseMs` = 2000).

**Keepalive + watchdog: the session never sleeps (Supervisor.cs)**
- Dedicated ping thread sends a heartbeat every 10 s (`PingIntervalMs` = 10000).
- Watchdog thread checks every 5 s and force-reconnects after 75 s of inactivity (`WatchdogTimeoutMs` = 75000): `[Watchdog] No activity for {n}s — reconnecting`.
- Result: every infected machine holds a live TLS socket to the controller for as long as the box is on.

**Command dispatch: the bot takes orders (Client.Raton/HandlePacket.cs)**
- `PacketReader` queues inbound packets on its own thread; `HandlePacket.Run(item)` dispatches operator commands. The client implements the full handler set: shell, file manager/upload/download, keylogger, clipboard/clipper, webcam, microphone, audio, desktop streaming, process manager, registry editor, wifi, GPS, ransomware, DDoS, chat, message box, screen locker, stealer modules (Steam, Xbox, Telegram, AnyDesk), HVNC.

**Persistence on the host (Program.cs)**
- `AddToStartup()`: creates a Scheduled Task via `schtasks` AND writes `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, whichever succeeds.
- `Config.Startup` gates it, so the builder decides per build.
- `SurvivalHandler.cs` goes further: an offline `reg load` script writing a `RunOnce` entry into the offline SOFTWARE hive (recovery-environment persistence).

**Defense tampering (Commands.Handlers/DefenderStuff.cs)**
- On command it sets TamperProtection=0 and DisableAntiSpyware=1 under HKLM, with take-ownership fallbacks, to keep the bot resident.

**Pre-flight checks (EnvironmentCheck.cs)**
- `CheckRegistryKeys()` probes the environment before the channel comes up (analysis/victim screening).

## Verdict

RATon is a textbook botnet client: reverse TLS connect-back, permanent keepalive, infinite auto-reconnect, reboot persistence, and a command set that includes DDoS tooling. The operator side (the builder/panel, decompiled separately) confirms the architecture: `Server.Connection`/`HandleClient` accept the reverse connections per client.

Note on the vendor backend: `BackendClient` in the builder talks to `https://raton-backend-production.up.railway.app` with an `X-Raton-Key` header. That is the malware vendor's licensing/update backend (session login, builder), not the bot C2; bot traffic goes operator-host:port via `Config.ht`/`Config.pt`.

All findings from static analysis only; nothing was executed.
