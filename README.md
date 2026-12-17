<p><img src="./memory-check.png" alt="Memory Check" width="72" height="72"></p>

# Memory Check

Review where your AI lost context, inspect the evidence, and carry the fixes into the next conversation.

Created by **[Lorenzo Massaro](https://github.com/LorMas05)** · Published by Eternal Tech.

<!-- memory-check-lts:begin -->
## Download 0.15.39 LTS

Choose the row that matches your computer. Each link downloads an installer from the official release.

| Your computer | Installer |
| --- | --- |
| **Windows · x64** | [Download Windows Setup (.exe)](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.39-lts.1/Memory.Check_0.15.39_x64-setup.exe) |
| **Mac · Apple Silicon** | [Download for Apple Silicon (.pkg)](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.39-lts.1/Memory-Check_0.15.39_apple-silicon.pkg) |
| **Mac · Intel** | [Download for Intel (.pkg)](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.39-lts.1/Memory-Check_0.15.39_intel.pkg) |
| **Linux · x86-64** | [Debian / Ubuntu (.deb)](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.39-lts.1/Memory-Check_0.15.39_amd64.deb) · [AppImage](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.39-lts.1/Memory-Check_0.15.39_amd64.AppImage) |

On Mac, choose **Apple menu → About This Mac**. If it says **Chip** with an Apple M-series name, choose Apple Silicon. If it says **Processor** with Intel, choose Intel.

Memory Check analyzes your chats locally. You choose which apps to connect. For a limited test, import a file containing just one conversation. On Mac, use a user account with a working login keychain. If macOS cannot find it, choose Cancel. Keep your existing keychain intact.

[0.15.39 release notes](https://github.com/eternalTech-ai/memorycheck/releases/tag/v0.15.39-lts.1) · [SHA-256 checksums](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.39-lts.1/SHA256SUMS.txt)
<!-- memory-check-lts:end -->

## Start using Memory Check

[Installation and updates](./INSTALL.md) · [Connect browser chats](./BROWSER-CONNECTIONS.md) · [Use project skills](./INSTALL.md#use-project-skills)

1. **Start a scan.** Install Memory Check and open it. Review the preselected apps and websites. For a small trial, select **Import one file** and choose a file with only the chats you want to review.
2. **Check a result.** In **Overview**, select a tool and a date range. In **Live**, choose a recent chat and open the message behind a finding. For website chats, confirm the first saved message under **Browser**.
3. **Choose where the correction belongs.** A temporary goal stays with one chat. A project fix helps with a specific mistake. A skill describes a method your AI can reuse.

| I want to… | Open |
| --- | --- |
| Keep two tasks in the same folder separate | **Live → Set goal** |
| Review one mistake before saving a correction | **Live → Review fixes** |
| Give new chats access to shared project notes | **Projects → Folders → Optimize folder** |
| Create or import a skill | **Library → Create skill** |
| Apply standard fixes after scans | **Projects → Set up auto-apply** |
| Reuse an existing skill in another project | **Library → My skills → Add to project** |
| Turn off a saved correction | **Library → Saved fixes** |
| Manage general rules for Codex and Claude Code | **Settings → Rules for all projects** |

[See examples and learn how to undo a change](./INSTALL.md#where-a-fix-applies) · [Find a missing tool](./INSTALL.md#my-tool-is-missing) · [Update an existing installation](./INSTALL.md#upgrade-an-existing-installation)

## See it in action

The Windows walkthrough uses three example conversations. Your workspace shows the histories you connect.

![Memory Check Overview with a timeline and evidence categories](./media/overview.png)

[Watch the short walkthrough](./media/demo.gif) to go from the Overview to the conversation and the recorded evidence. Controls in older recordings can differ from the current release.

## What you can investigate

1. **A claim with a missing source.** The AI names a file, version or figure. Check which evidence Memory Check found in the records you connected before relying on the claim.
2. **Work reported as done without a matching check.** Review the answer and captured tool activity to see whether a test run or other verification was recorded.
3. **An instruction you had to repeat.** Go back to the earlier message, see where the rule was repeated, and review suggested fixes in Live.

## How Memory Check analyses your chats

Memory Check reads the local AI histories, imports and browser captures you choose to connect. It compares messages with previous context and, where available, recorded file reads, actions and test results. A missing recording marks something worth investigating. The optional local model reviews flagged answers on supported devices.

**Why can estimates change?** New evidence can clear a flag. Several replies can also belong to one turn. Open the help icon next to **Money lost** to compare flagged replies with the turns counted and see the calculation. [Read the estimate guide](./INSTALL.md#how-estimates-change).

The analysis runs on your device. Browser capture can save selected website conversations to the local workspace. Use **Settings → Data and privacy** to see what the app stores and manage retention.

## Feedback and reports

[Send feedback or report a problem](https://github.com/eternalTech-ai/memorycheck/issues/new?template=memory-check.yml). Include your Memory Check version, operating system, the tool or browser involved and the steps you took. Use sample text or a cropped screenshot for public reports.

[Report a security issue privately](https://github.com/eternalTech-ai/memorycheck/security/advisories/new).

## Release information

[Star on GitHub](https://github.com/eternalTech-ai/memorycheck) · [Past releases](https://github.com/eternalTech-ai/memorycheck/releases) · [Download website](https://eternaltech-ai.github.io/memorycheck/)

This repository distributes official installers, documentation and update metadata for the proprietary Memory Check desktop app.
