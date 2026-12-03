# Memory Check downloads

Official desktop installer distribution for Memory Check by Eternal Tech. This public repository contains download documentation and release assets only; the application source remains private.

## Downloads

No stable release is published here yet. Qualified test packages will be clearly marked as prereleases, with exact version, platform, SHA-256 checksums and test limitations. A successful build alone is not a completed release qualification.

Choose the package for your computer:

| Computer | Guided installer | Alternative |
| --- | --- | --- |
| Windows x64 | `.exe` setup | — |
| Mac with Apple chip (M1 and later) | Apple Silicon `.pkg` | `aarch64.dmg` |
| Mac with Intel processor | Intel `.pkg` | `x64.dmg` |

The local AI model is downloaded separately by the installed app after the user enables it. The model is not embedded in these small installers. No llama or terminal setup is required from the user.

Development packages may be unsigned (Mac app ad-hoc, PKG unsigned and not notarized); consult the individual release notes. Do not disable operating-system security protections to install a package.

## Website integration

The Eternal Tech and AGVM websites can link to the same versioned release assets in this repository. Users should not need a GitHub account to download public release assets. Private Actions artifacts are temporary and are not the public download channel.

The current desktop client does not implement automatic application updates. A future updater will require a verified HTTPS update manifest and signed update artifacts in addition to the download installers. No live updater feed is published here yet.
