<p><img src="./memory-check.png" alt="Memory Check" width="72" height="72"></p>

# Memory Check

Review where your AI lost context, inspect the evidence, and carry the fixes into the next conversation.

Created by **[Lorenzo Massaro](https://github.com/LorMas05)** · Published by Eternal Tech.

<!-- memory-check-lts:begin -->
## Download 0.15.41 LTS

Choose the row that matches your computer. Each link downloads an installer from the official release.

| Your computer | Installer |
| --- | --- |
| **Windows · x64** | [Download Windows Setup (.exe)](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.41-lts.1/Memory.Check_0.15.41_x64-setup.exe) |
| **Mac · Apple Silicon** | [Download for Apple Silicon (.pkg)](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.41-lts.1/Memory-Check_0.15.41_apple-silicon.pkg) |
| **Mac · Intel** | [Download for Intel (.pkg)](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.41-lts.1/Memory-Check_0.15.41_intel.pkg) |
| **Linux · x86-64** | [Debian / Ubuntu (.deb)](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.41-lts.1/Memory-Check_0.15.41_amd64.deb) · [AppImage](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.41-lts.1/Memory-Check_0.15.41_amd64.AppImage) |

On Mac, choose **Apple menu → About This Mac**. If it says **Chip** with an Apple M-series name, choose Apple Silicon. If it says **Processor** with Intel, choose Intel.

Memory Check analyzes your chats locally. You choose which apps to connect. For a limited test, import a file containing just one conversation. On Mac, use a user account with a working login keychain. If macOS cannot find it, choose Cancel. Keep your existing keychain intact.

[0.15.41 release notes](https://github.com/eternalTech-ai/memorycheck/releases/tag/v0.15.41-lts.1) · [SHA-256 checksums](https://github.com/eternalTech-ai/memorycheck/releases/download/v0.15.41-lts.1/SHA256SUMS.txt)
<!-- memory-check-lts:end -->

## Start using Memory Check

[Installation and updates](./INSTALL.md) · [Connect browser chats](./BROWSER-CONNECTIONS.md) · [Use project skills](./INSTALL.md#use-project-skills)

1. **Start a scan.** Leave **Apps on this computer** on to find supported saved chats automatically. For **AI websites**, connect the browser extension where available. Use **More options** to narrow the scan or **Import one file** for a trial.
2. **Follow an issue.** Choose the tool and dates in **Overview**. Select a row under **What keeps going wrong?**. In **Problems**, expand **Cases in your chats** to see the messages. Choose **Live** to open a recent conversation.
3. **Choose where the correction belongs.** A temporary goal stays with one chat. A project fix helps with a specific mistake. A skill describes a method your AI can reuse.

| I want to… | Open |
| --- | --- |
| Keep two tasks in the same folder separate | **Live → Set goal** |
| Review one mistake before saving a correction | **Live → Review fixes** |
| Give new chats access to shared project notes | **Fixes → Folders → Optimize folder** |
| Create or import a skill | **Library → Create skill** |
| Apply standard fixes after scans | **Fixes → Set up auto-apply** |
| Reuse an existing skill in another project | **Library → My skills → Add to project** |
| Pause suggestions and new project saves from one conversation | **Live → Pause for chat** |
| Turn off a saved correction in one folder | **Library → Saved fixes** |
| Check whether a problem happened again | **Fixes → Similar issues** after new chats are scanned |
| Manage general rules for Codex and Claude Code | **Settings → Rules for all projects** |

[See examples and learn how to undo a change](./INSTALL.md#where-a-fix-applies) · [Find a missing tool](./INSTALL.md#my-tool-is-missing) · [Update an existing installation](./INSTALL.md#upgrade-an-existing-installation)

## See it in action

The screenshots and video use example data. Your results depend on the histories you connect.

![Overview showing estimated time lost and issue rates with sample counts](./media/overview.png)

[See an example of a repeated instruction in Problems](./media/problems.png)

[Watch the short walkthrough](./media/demo.gif) to go from the Overview to the conversation and the recorded evidence. Controls in older recordings can differ from the current release.

## Read your dashboard

**Rate** is selected when you open Overview. Choose **Count** for totals. A high percentage can come from a small sample. Look at the numbers beside it before comparing tools.

- **Chat length** groups chats by how many messages you sent. Expand it, filter by tool or issue and select a bar to see a recent example. A chat counts once in each comparison.
- **AI tools** compares findings per 100 answers. Open the chart and choose **Model** to compare models instead. One answer can have several findings.
- **Estimated time lost** separates rework and waiting. Select the hours for a breakdown or the amount to see how the estimate is valued.
- **Fixes** takes you to the folders and chats you can help. You choose where a fix can be saved.

## What you can investigate

1. **A claim with a missing source.** The AI names a file, version or figure. Check which evidence Memory Check found in the records you connected before relying on the claim.
2. **Work reported as done.** Open a success claim and compare it with the recorded result. A failed command followed by a claim that the same step succeeded calls for a closer look. Check for a successful retry.
3. **An instruction you had to repeat.** Compare both messages. If the rule belongs in future chats, save a fix in the right folder. Under **Fixes**, you can choose to add a verification step when the same problem returns.

## How Memory Check analyses your chats

Memory Check reads the local AI histories, imports and browser captures you choose to connect. It compares messages with previous context and, where available, recorded file reads, actions and test results. A missing recording marks something worth investigating. The optional local model reviews selected replies on supported devices. Turn it off from the sidebar or under **Settings → Local AI** to keep scanning without model inference.

**Why can estimates change?** New evidence can clear a finding. Time that you might spend rechecking a reply can affect the high estimate while its review is still open. [Read the estimate guide](./INSTALL.md#how-estimates-change).

The analysis runs on your device. Memory Check does not send an active-user counter. GitHub counts downloads, including updates and repeat downloads. Use **Settings → Data and privacy** to see what the app stores and manage retention.

## Feedback and reports

[Send feedback or report a problem](https://github.com/eternalTech-ai/memorycheck/issues/new?template=memory-check.yml). Include your Memory Check version, operating system, the tool or browser involved and the steps you took. Use sample text or a cropped screenshot for public reports.

[Report a security issue privately](https://github.com/eternalTech-ai/memorycheck/security/advisories/new).

## Release information

[Star on GitHub](https://github.com/eternalTech-ai/memorycheck) · [Past releases](https://github.com/eternalTech-ai/memorycheck/releases) · [Download website](https://eternaltech-ai.github.io/memorycheck/)

This repository distributes official installers, documentation and update metadata for the proprietary Memory Check desktop app.
