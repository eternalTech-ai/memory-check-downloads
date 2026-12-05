# Memory Check 0.15.8 — development preview

Windows x64, Mac Apple Silicon and Mac Intel installers from application tree `9607393dd4c190d559b65525c3c6fe542854b7ba`, reviewed source `d411393bff0c10bd00ed09742d969c6b9cc229eb`.

## Changes

- Compact Overview with cumulative estimated rework value, time, recorded chats/tokens, review counts, gauges and expandable evidence. Values are estimates associated with recorded activity, not money actually paid or a measured financial loss.
- Live conversation messages and grouped sub-agents; a parent remains visible when its sub-agent has activity in the selected period. Agent activity labels explain the timestamp-based heuristic.
- Fixed stale Overview trends after changing filters. Fixed the footer using the last incremental scan count instead of the full recorded-session count.
- Connections navigation, manual history folders, accessible-disk search and built-in Ask guidance remain available. Provider-cloud history is separate from local folder discovery.

## Verified package gates

Windows build, native tests, packaged browser-host protocol, guided install, repair, passive update and data-retaining uninstall checks passed in [run 47545215320](https://github.com/eternalTech-ai/agvm/actions/runs/47545215320). Windows was built from GitHub's PR merge commit `50e6ab878b577d717a9fbd3e91da96adf63443ef`; its complete application tree exactly matches the reviewed head and both Mac builds. Original CI metadata is retained.

Both Mac architectures passed frontend/native privacy and persistence tests, PKG install/launch, DMG mount/copy/launch and isolated signature-verified updater replacement in [run 47545660984](https://github.com/eternalTech-ai/agvm/actions/runs/47545660984). Final-source security CI passed in [run 47545215282](https://github.com/eternalTech-ai/agvm/actions/runs/47545215282).

Local verification: 1,048 frontend tests, 142 analysis-engine tests and 58 analysis/runtime/browser protocol checks passed. Fresh Windows reconnection found 5,636 physical history sessions, including 4,904 sub-agent sessions, with zero missing parent references. Local model/runtime download and CUDA inference produced saved reviews. A later same-version repair retained the protected key, model files, session count and 64 sampled saved review identities. These are bounded observations, not an exhaustive audit of every chat or every device. No additional visual inspection was performed for publication, as requested.

The production updater verifier must accept each signed release payload and reject changed bytes and a relabelled version before upload. Publication alone does not establish a new end-to-end 0.15.6 → 0.15.8 in-app upgrade test; that specific cross-version flow is not claimed here.

## Installation and updates

Choose one installer for your platform. PKG is the guided Mac route; DMG is an alternative. Local AI is downloaded separately inside the application after consent (model about 5.7 GB); it is not embedded in these installers.

Open **Settings → Updates → Check for updates**. Automatic checks and automatic installation are separate opt-ins. Normal updates/reinstalls preserve the saved workspace, permissions and local AI; a normal uninstall retains saved data. Original Claude/Codex histories are not deleted by the installer. An explicit application-data reset is a separate destructive operation.

The website download catalog and app updater manifest are promoted only after all 13 published assets have been downloaded anonymously and checked against the verified originals. Websites using the stable catalog follow the promoted release without hardcoded version numbers; website deployment and authentication are separate.

## Preview limitations

Windows is unsigned. Mac application signing is ad-hoc; PKGs are unsigned and not notarized. Cryptographic updater signatures do not replace Windows publisher signing or Apple notarization. Physical-Mac inference/suspend, offline Windows WebView2 installation and every device/provider are not qualified.

The browser extension is an unpacked Chrome/Edge preview, not Store-published. It observes loaded/rendered messages in explicitly connected open conversations, not whole-account history, hidden context or actual provider token usage. Authenticated provider-site capture remains unqualified. See [the English browser guide](https://github.com/eternalTech-ai/memory-check-downloads/blob/main/BROWSER-CONNECTIONS.md) for supported preview and experimental adapters and their limits.
