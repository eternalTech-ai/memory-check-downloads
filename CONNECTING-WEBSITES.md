# Connecting the DeTwin and Eternal Tech websites

The public binary repository is [eternalTech-ai/memory-check-downloads](https://github.com/eternalTech-ai/memory-check-downloads). The proprietary application source stays private.

1. Link the website's Memory Check button to the qualified release page, or render the five installer entries from that release's `DOWNLOADS.json`. Use its exact URLs, byte sizes and SHA-256 values.
2. Offer **Windows x64 EXE**, **Mac Apple Silicon PKG/DMG**, and **Mac Intel PKG/DMG**. On a Mac, Apple menu → About This Mac identifies an Apple M-series chip or an Intel processor. A user installs one Mac format, not both.
3. Link the release notes, `INSTALL.md` and `SHA256SUMS.txt`. Show the release channel and publisher signing status from the catalog.
4. Use **versioned asset URLs** from the catalog. GitHub's `/releases/latest` does not select development prereleases, and GitHub can normalize spaces in uploaded names to dots. Do not invent URLs from local filenames.
5. The sites do not need to store duplicate installers or obtain a new domain for this arrangement. The downloads stay in GitHub Releases. Website deployment, existing preview authentication and DNS remain the website colleague's responsibility.

## Public delivery through the two websites

DeTwin and Eternal Tech are the user-facing download pages. GitHub Releases stores the same public binary files for both sites; the private application source and local user histories are separate. A visitor can use the site's direct download button without opening GitHub or having a GitHub account. Someone who has a direct asset URL can also download it: this is deliberate public distribution, not an access-control mechanism.

Use three primary buttons: Windows x64, Mac Apple Silicon PKG and Mac Intel PKG. DMGs are optional alternatives. The catalog has an `assets` array with `name`, `url`, `bytes` and `sha256`; identify the three primary packages by the filename suffixes `_x64-setup.exe`, `_apple-silicon.pkg` and `_intel.pkg`. Display its `version` and preview/signing state. The updater `.app.tar.gz` and `.sig` files are not ordinary website installer buttons.

In the current app, users enable **Settings → Updates → Check automatically** once for startup/daily checks. **Download and install automatically** is a separate 0.15.8 opt-in and may restart the app. Both start off. The app must be running, normally or in its opted-in background mode; a fully closed app cannot check. A manual **Check for updates** is available. These requests do not upload chats or history-folder paths.

This layout is supported by [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository) and the [Tauri updater's static JSON support and mandatory package signatures](https://v2.tauri.app/plugin/updater/). No private GitHub token belongs in the website or desktop app.

## The HTTPS update feed

Memory Check 0.15.30 reads the [current updater feed](https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/updates/v2/latest.json). Users on 0.15.8 install 0.15.30 manually once. The older app keeps reading its [original updater feed](https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/updates/latest.json).

This is a small JSON index served over GitHub HTTPS, not another application or service to buy. It lists the qualified version and per-platform signed update payloads. **Do not create a placeholder or publish a feed pointing at an unpublished draft.** The app publisher installs the feed only after packages, public downloads, signatures and hashes pass verification. Website deployment is independent of this endpoint.

Daily checks and automatic installation are separate choices in **Settings → Updates**. The app verifies the update version and package signature before installation. Windows publisher signing and Apple notarization are checked by the operating system.

After verification and publication, the publisher copies `DOWNLOADS.json` to `downloads/current.json` on the main branch. Websites use that catalog to show the exact installer URLs. The app reads its per-platform signatures from the updater feed.

Stable website catalog: [downloads/current.json](https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/downloads/current.json).

For a static website, link to the current catalog's `release_url` or to the exact `url` of each installer in `assets`.

For Mac, updater `.app.tar.gz` files are for the app's update mechanism. The website's ordinary install choices remain PKG and DMG. The optional local AI is downloaded separately inside the app after consent, not through these website installer links.

## Current publication state

0.15.30 is a signed development preview for Windows x64, Mac Apple Silicon and Mac Intel. The browser setup guide explains supported providers, capture coverage and how to reload the extension after an app upgrade. [Browser connections](BROWSER-CONNECTIONS.md)


## Automatic website version selection

Use the stable catalog on every page visit; never embed a fixed installer version or use GitHub `/releases/latest`, which omits prereleases. The existing DeTwin/Eternal Tech website source already has a shared runtime catalog loader (`source/src/memory-check-catalog.js`, copied into the corporate build). It reads `downloads/current.json`, revalidates the public release and all five installer digests, and generates the platform links. No website rebuild is needed for a catalog-only promotion. GitHub cache propagation can take several minutes; Retry refreshes the metadata. Open pages do not poll continuously.

For another site, host [website-downloads.mjs](downloads/website-downloads.mjs) locally and copy [website-example.html](downloads/website-example.html). Call `connectDownloads` after rendering its three buttons and allow the catalog HTTPS origin in `connect-src`. The module is not meant to be imported from raw GitHub text.

For later releases, verify package signatures and anonymous downloads, then promote the catalog and `updates/v2/latest.json` together. New updater clients discover the new version and websites can refresh their installer links.

Website preview authentication, routing, DNS and launch/reminder permissions are unchanged by this installer release. The currently protected website download pages are separate from these public GitHub assets.
