# Website download integration

Link visitors to the [official installer picker](https://eternaltech-ai.github.io/memorycheck/). For a custom picker, read the [latest LTS catalog](https://github.com/eternalTech-ai/memorycheck/releases/latest/download/DOWNLOADS.json) from your server. It follows the official GitHub release. The catalog identifies the release and provides the name, HTTPS URL, size and SHA-256 checksum of each installer.

Offer Windows x64, Mac Apple Silicon, Mac Intel and the available Linux x86-64 packages. Use the [latest release page](https://github.com/eternalTech-ai/memorycheck/releases/latest) if the catalog is unavailable. Link to the [installation and update guide](https://eternaltech-ai.github.io/memorycheck/INSTALL.html) for help choosing a package.

The desktop app reads the [signed v2 updater manifest](https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/updates/v2/latest.json). This URL is for the updater and remains compatible with existing installations. The release catalog is the starting point for website download links.
