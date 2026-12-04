# Memory Check downloads

Official desktop installer distribution for Memory Check by Eternal Tech. This public repository contains download documentation and release assets only; the application source remains private.

## Downloads

[Download Memory Check 0.15.2 for Windows and Mac](https://github.com/eternalTech-ai/memory-check-downloads/releases/tag/v0.15.2-preview.1). This is a temporary development preview for installation and update testing. All 13 public assets were anonymously downloaded and their SHA-256 values verified. The newer 0.15.3 is being qualified separately.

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

Memory Check 0.15.2 supports optional automatic checks; download and installation require confirmation. In Settings → Updates, use Check now or enable automatic checks. The feed currently advertises 0.15.2, so no update is expected on that version until a higher verified version is published. See `CONNECTING-WEBSITES.md` for the feed and catalog contract.
