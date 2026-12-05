# Connecting the DeTwin and Eternal Tech websites

The public binary repository is [eternalTech-ai/memory-check-downloads](https://github.com/eternalTech-ai/memory-check-downloads). The proprietary application source stays private.

1. Link the website's Memory Check button to the qualified release page, or render the five installer entries from that release's `DOWNLOADS.json`. Use its exact URLs, byte sizes and SHA-256 values.
2. Offer **Windows x64 EXE**, **Mac Apple Silicon PKG/DMG**, and **Mac Intel PKG/DMG**. On a Mac, Apple menu → About This Mac identifies an Apple M-series chip or an Intel processor. A user installs one Mac format, not both.
3. Link the release notes, `INSTALL.md` and `SHA256SUMS.txt`. Development previews must remain identified as previews; they are not OS-signed/notarized production releases.
4. Use **versioned asset URLs** from the catalog. GitHub's `/releases/latest` does not select development prereleases, and GitHub can normalize spaces in uploaded names to dots. Do not invent URLs from local filenames.
5. The sites do not need to store duplicate installers or obtain a new domain for this arrangement. The downloads stay in GitHub Releases. Website deployment, existing preview authentication and DNS remain the website colleague's responsibility.

## Public delivery through the two websites

DeTwin and Eternal Tech are the user-facing download pages. GitHub Releases stores the same public binary files for both sites; the private application source and local user histories are separate. A visitor can use the site's direct download button without opening GitHub or having a GitHub account. Someone who has a direct asset URL can also download it: this is deliberate public distribution, not an access-control mechanism.

Use three primary buttons: Windows x64, Mac Apple Silicon PKG and Mac Intel PKG. DMGs are optional alternatives. The catalog has an `assets` array with `name`, `url`, `bytes` and `sha256`; identify the three primary packages by the filename suffixes `_x64-setup.exe`, `_apple-silicon.pkg` and `_intel.pkg`. Display its `version` and preview/signing state. The updater `.app.tar.gz` and `.sig` files are not ordinary website installer buttons.

In the current app, users enable **Settings → Updates → Check automatically** once for startup/daily checks. **Download and install automatically** is a separate 0.15.8 opt-in and may restart the app. Both start off. The app must be running, normally or in its opted-in background mode; a fully closed app cannot check. A manual **Check for updates** is available. These requests do not upload chats or history-folder paths.

This layout is supported by [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository) and the [Tauri updater's static JSON support and mandatory package signatures](https://v2.tauri.app/plugin/updater/). No private GitHub token belongs in the website or desktop app.

## The HTTPS update feed

The update-capable app is configured to read:

`https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/updates/latest.json`

This is a small JSON index served over GitHub HTTPS, not another application or service to buy. It lists the qualified version and per-platform signed update payloads. **Do not create a placeholder or publish a feed pointing at an unpublished draft.** The app publisher installs the feed only after packages, public downloads, signatures and hashes pass verification. Website deployment is independent of this endpoint.

0.15.8 supports optional daily checks and separately opted-in automatic download, installation and restart. Without that opt-in, download and installation require confirmation. Existing 0.15.2 clients confirm their first upgrade manually. Older non-updating installers need one manual upgrade. Signed version/payload verification is separate from Windows publisher signing and Apple notarization.

After publication, the publisher also places `DOWNLOADS.json` at `downloads/current.json` on this repository's main branch. The website can use that stable catalog URL to display the exact versioned installer URLs; the app's `updates/latest.json` is a different schema. Never publish either pointer before public package verification.

Stable website catalog: [downloads/current.json](https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/downloads/current.json).

For a static website, use these exact versioned links:

- [Windows x64 setup](https://github.com/eternalTech-ai/memory-check-downloads/releases/download/v0.15.8-preview.1/Memory.Check_0.15.8_x64-setup.exe)
- [Mac Apple Silicon PKG](https://github.com/eternalTech-ai/memory-check-downloads/releases/download/v0.15.8-preview.1/Memory-Check_0.15.8_apple-silicon.pkg)
- [Mac Intel PKG](https://github.com/eternalTech-ai/memory-check-downloads/releases/download/v0.15.8-preview.1/Memory-Check_0.15.8_intel.pkg)
- [Mac Apple Silicon DMG](https://github.com/eternalTech-ai/memory-check-downloads/releases/download/v0.15.8-preview.1/Memory.Check_0.15.8_aarch64.dmg)
- [Mac Intel DMG](https://github.com/eternalTech-ai/memory-check-downloads/releases/download/v0.15.8-preview.1/Memory.Check_0.15.8_x64.dmg)

For Mac, updater `.app.tar.gz` files are for the app's update mechanism. The website's ordinary install choices remain PKG and DMG. The optional local AI is downloaded separately inside the app after consent, not through these website installer links.

## Current publication state

0.15.8-preview.1 is published for Windows x64, Mac Apple Silicon and Mac Intel. All 13 assets were downloaded anonymously and checked against the locally verified originals before publishing the feed and catalog. The feed advertises 0.15.8. Existing update-capable clients can discover the selected version; clients already on 0.15.8 correctly show no newer published update. The graphical evidence dashboard and unpacked browser extension preview are available after upgrading; computer search remains in Connections. See BROWSER-CONNECTIONS.md for provider coverage and manual unpacked-extension updates.


## Automatic website version selection

Use the stable catalog on every page visit; never embed a fixed installer version or use GitHub `/releases/latest`, which omits prereleases. The existing DeTwin/Eternal Tech website source already has a shared runtime catalog loader (`source/src/memory-check-catalog.js`, copied into the corporate build). It reads `downloads/current.json`, revalidates the public release and all five installer digests, and generates the platform links. No website rebuild is needed for a catalog-only promotion. GitHub cache propagation can take several minutes; Retry refreshes the metadata. Open pages do not poll continuously.

For another site, host [website-downloads.mjs](downloads/website-downloads.mjs) locally and copy [website-example.html](downloads/website-example.html). Call `connectDownloads` after rendering its three buttons and allow the catalog HTTPS origin in `connect-src`. The module is not meant to be imported from raw GitHub text.

Each future publisher must complete package/signature/anonymous-download verification, publish an immutable release, then promote `downloads/current.json` and `updates/latest.json` together. That promotion updates website selection and in-app discovery without hardcoded website versions. Never point either file at a draft or an unverified candidate.

Website preview authentication, routing, DNS and launch/reminder permissions are unchanged by this installer release. The currently protected website download pages are separate from these public GitHub assets.
