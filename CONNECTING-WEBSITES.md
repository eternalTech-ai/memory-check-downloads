# Website download integration

Link visitors to the [official installer picker](https://eternaltech-ai.github.io/memorycheck/). For a custom picker, read the [latest LTS catalog](https://github.com/eternalTech-ai/memorycheck/releases/latest/download/DOWNLOADS.json) from your server. It follows the official GitHub release. The catalog identifies the release and provides the name, HTTPS URL, size and SHA-256 checksum of each installer.

Offer Windows x64, Mac Apple Silicon, Mac Intel and the available Linux x86-64 packages. Use the [latest release page](https://github.com/eternalTech-ai/memorycheck/releases/latest) if the catalog is unavailable. Link to the [installation and update guide](https://eternaltech-ai.github.io/memorycheck/INSTALL.html) for help choosing a package.

The desktop app reads the [v2 manifest with signed update packages](https://raw.githubusercontent.com/eternalTech-ai/memorycheck/main/updates/v2/latest.json). This URL is for the updater and remains compatible with existing installations. Some catalog URLs use the previous repository name for compatibility with installed clients.

Use the [current LTS snapshot](https://raw.githubusercontent.com/eternalTech-ai/memorycheck/main/downloads/current.json) to check the catalog version against the GitHub release. Display one complete release at a time. If either source is still updating, send visitors to the release page. Separate the Windows setup file, the two Mac packages, AppImage and Debian package from updater-only payloads and signature files.

GitHub records a download count for each release asset. This can include upgrades, repeat downloads and tests. It cannot tell you how many people installed the app or how many are active.
