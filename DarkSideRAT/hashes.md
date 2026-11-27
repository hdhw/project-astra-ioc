# Hash database

32 hashes in the database: 25 family samples (MalwareBazaar), 3 URLhaus payload records, 1 triage lead (low confidence), the user-built analysis sample (listed twice: pre- and post-Triage), and 1 disputed exclusion marker.

All identifiers are defensive. No binaries are hosted here.

| SHA-256 | Date | Type | Tags | Reporter | Source | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `39588f1bb49c23ced88d69b84aa3295d63773536a650ff49717889d1c0e28db9` | 2026-11-22 | exe | DarkSideRAT · user-built | user build · static analysis | sample | Analyzed statically this session: config recovered (darkside[.]cy C2, /get_stub.php?id= gate, GodzillaLOL user-agent, Global\PFNX_Side mutex). Nothing executed. Container zip sha256 a2be3c93…24f7df. |
| `b88e8a73d7f1c39f6f7c32a0e36210d234dae70336d47b24d361c3f452e1e55e` | 2026-11-05 | exe | DarkSideRAT | adrian__luca | bazaar |  |
| `ba256723634c45c4d3f5fbba47c7c2841e4b7d80377861f87e96d44a60d60317` | 2026-09-21 | exe | DarkSideRAT | KnownSpotter | bazaar |  |
| `d8e869aabde78e5fc214c93fb73ccf6b4853613906595b032a971162e28e6474` | 2026-08-11 | vbs | DarkSideRAT | abuse_ch | bazaar | URLhaus signature payload, sighted 2026-08-11 → 08-15 |
| `df9ef432a54a9a7bd9987041556d860427fc0f95414eede0343c63d4d9e14ae0` | 2026-07-05 | exe | Cerbu · Downloader · kryptik · Lazy · Zusy | Alex_sev | bazaar |  |
| `47c72580795661e45c4ea0dcc31954cc63467f149e013fb77a6816ad67ac2750` | 2026-06-02 | exe | DarkSideRAT | adrian__luca | bazaar | URLhaus sighting 2026-05-30 → 05-31 |
| `bd3bd0c2c33c024dd984b3b809d2cab4aedee455a8a1a90e29009e9db75682d8` | 2026-05-05 | exe | DarkSideRAT | BastianHein | bazaar |  |
| `fd2b7f9ade749c08cfc11a27d0fb5f094d044a59b11b17a8767ff891f89f55a8` | 2026-04-12 | exe | DarkSideRAT | BastianHein | bazaar |  |
| `abe40b94157ba52d6f3c588b22f745954f1bb80188cb912b14457a998407eac1` | 2026-03-30 | exe | DarkSideRAT · lofty · luckyware | Neiki | bazaar |  |
| `b58feae5380a19b70a67c6885f567ca82104fd5567cc0e6088ec3000f681172c` | — | exe | DarkSideRAT | BastianHein | bazaar |  |
| `e0cf76bcd1e71192d54e72c229616e5d0fc2ac20451272e317608b37d89582a8` | — | exe | DarkSideRAT | BastianHein | bazaar |  |
| `cbf79383588f6caa31ff2f8ecd26a4ed49b3cc21df67bffc2d171e5b3b4a25db` | — | exe | DarkSideRAT | BastianHein | bazaar |  |
| `4661708ed18968f7adf604c9b9155d7114b3ff03a4fcbe4fa5b40464aa74758d` | — | exe | Confidence · DarkSideRAT | Skynet11 | bazaar |  |
| `e82c1f7fb8c68a66f0b0f983314ad2746aaf8f8023c7f6d6c87fb766239251ff` | — | exe | DarkSideRAT | Neiki | bazaar |  |
| `995ec18dae9cd100eda1a1f0531aec5cf862325ace78bdf6580b9b37d506417a` | — | exe | DarkSideRAT · upx-dec | abuse_ch | bazaar |  |
| `bdbe1fa6c7c83a005f898d4017705078e32673bdbffa22da78b15468cba1d4fe` | — | exe | DarkSideRAT · UPX | Neiki | bazaar |  |
| `0c301e54719c51ba49bf839a6c013e5e53ad85e9f7f2c92e6c7ddce14f36ab00` | — | exe | DarkSideRAT · luckyware | Neiki | bazaar |  |
| `52c7b152ffdedf32e359793c19bf460eac0160ae341d05b490ce89dc5df223e0` | — | exe | DarkSideRAT | Neiki | bazaar |  |
| `898f785d61872d45ba47432c16db134c7256174b911e89429c71490bb0282c05` | — | exe | DarkSideRAT | Neiki | bazaar |  |
| `b106e30b8b9c96a20f5bfd0608ff24668a1e4c6249e9ab77ef2c53de31337c93` | — | exe | DarkSideRAT · luckyware · RAT | Neiki | bazaar |  |
| `0005626a93719fa8620cf1ed3be816cbb80f11d4b8e99985f25bb7e3175af6a0` | — | exe | DarkSideRAT | Neiki | bazaar |  |
| `4544458cd52f7440464cde95e74e7812f7aa6ba936bda011a5b1e6f684fafa47` | — | exe | DarkSide · darkside[.]cy · luckyware · RAT · webbased | Neiki | bazaar | Sample tags name darkside[.]cy directly |
| `f63ee52cf8bc3a075eddddeaa198ddb3bff5adf3da41dcc68f28a4e1ca2cd506` | — | exe | DarkSideRAT | juroots | bazaar | URLhaus sighting 2025-11-05 → 2026-04-20; ANY.RUN verdict malicious (PE32+) |
| `d5dfd2e6955070a9e589514f7f22f9802028689ac7c3517400a3bcf3eaaf2a55` | — | exe | DarkSideRAT | burger | bazaar |  |
| `79b29db4e697ff04bd8803d2e1dad6649c1085ad017b2e2f2fc7ccd67c5c6f1d` | — | exe | darkside[.]cy · DarkSideRAT · luckyware | Neiki | bazaar | URLhaus sighting 2025-10-04; researcher comment names darkside[.]cy as C2 (attributed, not proven) |
| `1bcbfd9ac33894b0b1505766c67bede9ca56d934733ff24cd89fd25aef3f6f87` | — | exe | DarkSideRAT · php | abuse_ch | bazaar | Earliest family sample; URLhaus sighting 2025-09-08 |
| `600fd59a6114e08606f4bbc881c1c156193ff01371e1144a05ca787d365e067d` | — | payload | DarkSideRAT | URLhaus signature | urlhaus | Shared payload of pee-files[.]nl, devruntime[.]cy, exo-api[.]tf (Oct 5 batch) |
| `245c4870dbf4b2f0102835addb1780d845bd1c31d5ac2a8ac7a5dfe993d6365f` | — | payload | DarkSideRAT | URLhaus host pages | urlhaus | pee-files[.]nl payload; also on exo-api[.]tf (Nov 17 untagged sighting) |
| `faba2d6acfa49f75b81572000c702768c235b3de5c98c6c16f2c474ec6b3f0a0` | — | payload | DarkSideRAT | URLhaus host page | urlhaus | darkside[.]cy host payload table |
| `357a3b2e086e8135821aa7254d9dba2d29aef8052f1d32810d63fc03c05ef41a` | — | unknown | Triage lead | dossier v1 | triage | Behavioral-report lead tied to vcc-library[.]uk; family attribution unconfirmed |
| `39588f1bb49c23ced88d69b84aa3295d63773536a650ff49717889d1c0e28db9` | — | exe | DarkSideRAT · trojan | Triage (our submission) | sample | Sample[.]exe, MD5 439f8be6b5fe37c2fb1cdc882a90deab · Triage static score 10/10, YARA family_darksiderat; behavioral 1/10, no C2 traffic |
| `852a0f8c7f61d4cb2ec5ccfd0598882173dedda8b83e17e84f6a9c0518af7b5f` | — | — | DISPUTED | ANY.RUN | disputed | XMRig association, not DarkSideRAT. Retained as an exclusion marker. |

## Reading the set

- The 25 MalwareBazaar rows are the family's public sample set on abuse.ch (pulled 2026-11-22; full set captured). The `sha256-samples.txt` file in this folder lists exactly those 25.
- The three `urlhaus` payload rows (`600fd59a…`, `245c4870…`, `faba2d6a…`) are the payload hashes shared across the /Stb/Retev.php delivery cluster: pee-files[.]nl, devruntime[.]cy and exo-api[.]tf share `600fd59a…`; pee-files also carries `245c4870…` (also seen on exo-api[.]tf in an untagged Nov 17 sighting).
- Row `357a3b2e…` is a behavioral-report lead tied to the vcc-library[.]uk-era investigation; its family attribution is **unconfirmed** and kept separate.
- `852a0f8c…` is the disputed exclusion (XMRig association, not DarkSideRAT).
- The `d8e869aa…` VBS sample is the URLhaus signature payload sighted 2026-08-11 → 08-15; `1bcbfd9a…` is the earliest family sample (2025-09-08), giving a signature window of **2025-09-08 → 2026-11-05**.
