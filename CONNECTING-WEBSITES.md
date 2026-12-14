# Website download integration

Use the [public download catalog](https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/downloads/current.json) to show the current Memory Check version and installer links. The catalog has a `release_url` and an `assets` array with filenames, URLs, sizes and SHA-256 checksums.

Offer the Windows setup EXE, the Apple Silicon PKG and the Intel PKG as the three primary downloads. Open the catalog's release URL if the installer data is unavailable. The release page also links to the [installation guide](INSTALL.md) and checksums.

The desktop app reads the [signed v2 updater manifest](https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/updates/v2/latest.json), with a separate payload for each platform. Publish the release assets first. After verifying the public bytes and signatures, advance the download catalog and updater manifest in the same commit.

Use public HTTPS links. Visitors can download the installer directly. Website integration code belongs in the private project repository.
