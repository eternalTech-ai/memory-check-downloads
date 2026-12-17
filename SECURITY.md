# Memory Check security

## Verify a download

Use the [official installer picker](https://eternaltech-ai.github.io/memorycheck/) or the [latest LTS release](https://github.com/eternalTech-ai/memorycheck/releases/latest). Choose the package for your operating system and processor.

1. Compare the package name and version with the release. The attached **SHA256SUMS.txt** lists the expected SHA-256 digest of each file.
2. On Windows, check the publisher under **Properties → Digital Signatures**. On macOS, use the signed and notarized installer. If the platform rejects a signature or the digest differs, stop and download a fresh copy from the official release.
3. In-app updates verify the package signature before installation. Use **Settings → Updates** to check for a newer release. A Debian package requires a separate installation.

## Automatic changes to project files

Auto-apply starts off. When you enable it, check the selected projects, chat triggers and standard fixes. Anyone who can access a shared project may see its instructions. A chat trigger limits which findings can cause a write to the project. It does not restrict who can read the resulting file. Turn off auto-apply in **Projects** to stop future additions and review existing items under **Library → Saved fixes**.

## Keep your workspace private

- Memory Check reviews connected histories on this device. The extension stores selected browser messages locally. The app contacts GitHub for update checks and package downloads.
- Markdown saved in a project may be visible to collaborators or tools that open that folder. Review files before committing the project. Text you copy to an external AI is shared with the service you choose.
- For a small trial, import a single file containing sample conversations. Keep your original keychain when troubleshooting a protected workspace.

## Report a security issue

Use [GitHub private vulnerability reporting](https://github.com/eternalTech-ai/memorycheck/security/advisories/new). Include the version, platform, impact and the shortest steps to reproduce the issue with sample data. Leave out credentials, chat text, workspace files and personal identifiers.

For other issues, use the [public feedback form](https://github.com/eternalTech-ai/memorycheck/issues/new?template=memory-check.yml). Remove private details from screenshots.
