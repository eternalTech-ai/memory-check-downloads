# Connecting the Eternal Tech and AGVM websites

The public binary repository is [eternalTech-ai/memory-check-downloads](https://github.com/eternalTech-ai/memory-check-downloads). The proprietary application source stays private.

1. Link the website's Memory Check button to the qualified release page, or render the five installer entries from that release's `DOWNLOADS.json`. Use its exact URLs, byte sizes and SHA-256 values.
2. Offer **Windows x64 EXE**, **Mac Apple Silicon PKG/DMG**, and **Mac Intel PKG/DMG**. On a Mac, Apple menu → About This Mac identifies an Apple M-series chip or an Intel processor. A user installs one Mac format, not both.
3. Link the release notes, `INSTALL.md` and `SHA256SUMS.txt`. Development previews must remain identified as previews; they are not OS-signed/notarized production releases.
4. Use **versioned asset URLs** from the catalog. GitHub's `/releases/latest` does not select development prereleases, and GitHub can normalize spaces in uploaded names to dots. Do not invent URLs from local filenames.
5. The sites do not need to store duplicate installers or obtain a new domain for this arrangement. The downloads stay in GitHub Releases. Website deployment, existing preview authentication and DNS remain the website colleague's responsibility.

## The HTTPS update feed

The update-capable app is configured to read:

`https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/updates/latest.json`

This is a small JSON index served over GitHub HTTPS, not another application or service to buy. It lists the qualified version and per-platform signed update payloads. **Do not create a placeholder or publish a feed pointing at an unpublished draft.** The app publisher installs the feed only after packages, public downloads, signatures and hashes pass verification. Website deployment is independent of this endpoint.

0.15.2 supports optional daily checks; download and installation require confirmation. Fully automatic installation is planned for 0.15.3. Older non-updating installers need one manual upgrade. Signed version/payload verification is separate from Windows publisher signing and Apple notarization.

After publication, the publisher also places `DOWNLOADS.json` at `downloads/current.json` on this repository's main branch. The website can use that stable catalog URL to display the exact versioned installer URLs; the app's `updates/latest.json` is a different schema. Never publish either pointer before public package verification.

For Mac, updater `.app.tar.gz` files are for the app's update mechanism. The website's ordinary install choices remain PKG and DMG. The optional local AI is downloaded separately inside the app after consent, not through these website installer links.

## Current publication state

0.15.2-preview.1 is published for Windows x64, Mac Apple Silicon and Mac Intel. All 13 assets were downloaded anonymously and checked against the locally verified originals before publishing the feed and catalog. The feed initially advertises 0.15.2; clients on that version correctly show no newer update until the qualified 0.15.3 replaces the feed.
