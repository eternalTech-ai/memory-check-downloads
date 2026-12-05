# Memory Check downloads

Official desktop installer distribution for Memory Check by Eternal Tech. This public repository contains download documentation and release assets only; the application source remains private.

## Website buttons that follow the current version

DeTwin and Eternal Tech can host [the small website helper](downloads/website-downloads.mjs) and adapt [the HTML example](downloads/website-example.html). It reads the stable [download catalog](downloads/current.json) when the page loads and sets the three Windows/Apple Silicon/Intel buttons to the exact promoted installer URLs. A future catalog promotion updates both sites without editing version numbers in their pages. The sites must permit the HTTPS catalog in their Content Security Policy. Host the JavaScript on the website; a raw GitHub text response is not a JavaScript module CDN.

The helper validates package version, repository URL, hashes and platform entries before changing buttons. If the catalog cannot be loaded, the ordinary release-page links remain available. No GitHub token or account is required. Fixed versioned links remain fixed; they do not automatically follow new versions. Updater manifests and website catalogs have different schemas.

## Downloads

[Download Memory Check 0.15.8 for Windows and Mac](https://github.com/eternalTech-ai/memory-check-downloads/releases/tag/v0.15.8-preview.1). Development preview for Windows x64, Mac Apple Silicon and Mac Intel. All 13 public assets were anonymously downloaded and SHA-256 checked before promoting the catalog and updater feed. Adds the compact Overview, conversation messages and grouped sub-agents in Live; fixes stale filter trends, parents missing from agent-only periods and the recorded-session footer count. [Release qualification and limitations](RELEASE-0.15.8.md).

Choose the package for your computer:

| Computer | Guided installer | Alternative |
| --- | --- | --- |
| Windows x64 | `.exe` setup | — |
| Mac with Apple chip (M1 and later) | Apple Silicon `.pkg` | `aarch64.dmg` |
| Mac with Intel processor | Intel `.pkg` | `x64.dmg` |

The local AI model is downloaded separately by the installed app after the user enables it. The model is not embedded in these small installers. No llama or terminal setup is required from the user.

Development packages may be unsigned (Mac app ad-hoc, PKG unsigned and not notarized); consult the individual release notes. Do not disable operating-system security protections to install a package.

## Website integration

The DeTwin and Eternal Tech websites can link to the same versioned release assets in this repository. Users should not need a GitHub account to download public release assets. Private Actions artifacts are temporary and are not the public download channel.

Memory Check 0.15.8 supports optional automatic checks and a separate opt-in for automatic installation. In Settings → Updates, use Check for updates or enable your preferred automatic update choices. Existing 0.15.2 clients can check, download, then install and restart while retaining their data. See `CONNECTING-WEBSITES.md` for the feed and catalog contract.

The published Windows 0.15.2 → 0.15.3 in-app update, fresh all-history setup and normal uninstall/reinstall passed on a disposable account. Recorded chats, source grants, protected key and authored cache/source-file fingerprints were retained. Mac PKG/DMG launch and isolated signed-update replacement passed separately on both architectures.

The published Windows 0.15.3 → 0.15.4 in-app update also passed, including the actual whole-computer-search controls and discovery of an authored nonstandard folder without granting it. Fresh all-history setup recovered 100-day-old and undated messages. Normal uninstall/reinstall reopened the retained recorded workspace. Counts, evidence, grants, protected key, cache and original-file fingerprints matched; SQLite integrity was OK with zero foreign-key violations. These checks used authored data in a disposable account.

The published Windows **0.15.4 → 0.15.5** in-app update passed on a disposable account: public manifest, signature-verified download, actual installer replacement and restart, retained chats/grants/key/cache/source files, and no expanded update consent. Native computer search, fresh recovery of old/undated messages and normal uninstall/reinstall retention also passed. SQLite integrity was OK with zero foreign-key violations. This uses authored data; it does not certify every device or cloud provider.


For 0.15.6, Windows packaging/install/repair/uninstall gates and both Mac architecture package/launch/update-replacement gates passed. The Windows native run passed 2,634 tests with one obsolete catalog-count assertion; the corrected complete target passed locally against byte-identical production sources. The original failed run is retained as failed. An additional hosted qualification job did not execute.

The published Windows **0.15.5 → 0.15.6** in-app update passed on the existing local installation: public manifest discovery, signature-verified download, actual installer replacement and restart, and exact final payload identity. Two safe busy deferrals preceded the successful retry. Bounded checks confirmed the protected key, folder grants, history scope, local model files and Auto backend were retained; visible chat/answer counts and the new evidence dashboard remained available, and Local AI returned ready. This was an existing-workspace test, not a fresh disposable CI installation or a complete database integrity scan. Automatic update consent was not expanded.

The extension is unpacked, not Store-published. Authenticated provider-site capture remains unqualified. It records loaded/rendered text, not account-wide history, hidden context or actual provider usage. Full-context local-AI and file/tool verdicts are unavailable for browser observations. GitHub Copilot IDE/CLI and Microsoft 365 Copilot require separate integrations. See the [connection and coverage guide](BROWSER-CONNECTIONS.md).


For 0.15.8, all required Windows native/build/install gates and both Mac architecture regression/package/install/launch/update-replacement jobs passed. The real updater verifier accepted all three production signatures and rejected modified bytes and version relabelling. The 0.15.6 → 0.15.8 public in-app upgrade is not independently claimed by these package checks. See [the full 0.15.8 report](RELEASE-0.15.8.md). Automatic checks and installation remain separate opt-ins; no consent is expanded by publication.
