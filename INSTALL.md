# Install Memory Check

Download the installer for your computer from the [official installer picker](https://eternaltech-ai.github.io/memorycheck/). A GitHub account is optional.

## Windows

1. Download the Windows `_x64-setup.exe` and open it.
2. Follow the installer prompts. Launch Memory Check when setup finishes, or open it from the Start menu.
3. Select the local AI apps and websites you use, then confirm the sources you want Memory Check to read.

## Mac

1. Open **Apple menu → About This Mac**. Choose **Apple Silicon** for an Apple M-series chip or **Intel** for an Intel processor.
2. Download and open the matching `.pkg`. Follow the standard installer prompts.
3. Open **Memory Check** in Applications. Select the AI sources you want to connect.

If you choose a DMG, drag Memory Check to Applications. Use one installer format.

**If the Mac cannot find a keychain**, choose **Cancel**. The app needs the login keychain to protect your local workspace. Use a regular macOS user session with an unlocked login keychain and retry. In an isolated environment, ask its administrator to provide a working default login keychain for the same user. Keep your original keychain and workspace together. Resetting the keychain can make saved data inaccessible.

## Linux x86-64

1. Download the AppImage or the DEB from the current release.
2. For AppImage, open the file properties, allow it to run as a program and open the file. For DEB, open it with your package manager and start Memory Check from Applications.
3. Use an unlocked desktop Secret Service keyring and choose local AI history folders or import a chat export.

On Linux, use the AppImage for in-app updates. Install a new DEB through your system package manager.

## Get your first results

1. On **Start your first scan**, detected local apps and available website options are preselected. Open **Choose apps** to narrow the list. Choose **Scan and set up browsers** to start, or turn off websites and choose **Connect local apps**. **Enable auto-scan** watches for supported saved histories when none are available yet.
2. For a smaller trial, choose **Import one file**. Only chats included in that file are imported. A single archive can contain many conversations. For live website capture, follow the [browser guide](BROWSER-CONNECTIONS.md) in the profile where you use AI.
3. Open **Overview** and check the date range and **AI sources**. In **Live**, choose a recent chat and select **Show it in the chat** to read the message behind a finding. **Fix it now** opens the actions for that conversation.
4. On supported devices, open **Settings → Local AI** for local review. The app downloads the model and runtime after you enable them. Check the download size and model in the app before enabling it. Scanning and the built-in skills work without that download.

### My tool is missing

The setup catalog shows supported tools. **Overview** shows what your connected sources actually supplied. Start with **All AI** and **All time**. Check **Connections** for paused sources and processing progress.

- **Local auto-scan** looks for readable histories from Gemini CLI, Antigravity, GitHub Copilot CLI, Copilot in VS Code, Cursor, Qwen Code, OpenCode, Cline, Roo Code, Kilo Code, Continue, Goose, Crush, Kimi CLI, Ollama, LM Studio, Jan, Open WebUI and AnythingLLM. A local model alone may have no saved history. Antigravity needs readable transcripts.
- **Codex, Claude Code & files** lists local history folders and file imports. Use **Add history folder** when you save local sessions outside the usual location. A grant for one folder covers only that folder.
- **Browser chats** uses the extension. Gemini on the web and Gemini CLI have separate records. The same applies to Claude online and Claude Code. Check the [website coverage table](BROWSER-CONNECTIONS.md#what-each-connection-reads) before expecting older chats.
- **Search this computer** helps you find other local histories. Review the paths before adding them.

## Set the date range from a chart

**Money lost** in Overview combines the estimated value of time and rework tokens in the selected period. It is a high estimate. Your actual subscription bill can be different. Select the total to see the breakdown.

Open the calendar on the Overview timeline or on a detailed chart. Choose a preset or enter both dates. In Overview, select a column to zoom to its dates. In a detailed timeline, select one column or drag across a range, then select **Zoom to these dates**. The charts share the same work period and keep the AI and model filters. Select **All time** in the calendar to reset the dates.

### How estimates change

Open **Overview** and select the help icon next to **Money lost**. Compare the same dates, sources and models. The breakdown shows your estimated work and waiting, the hourly rate and the token value that was included.

- A missing source is a reason to check a reply. The app looks for the specific statement and checks it against the available evidence. A question about a rule can have a different meaning from an instruction.
- A review may support a claim, flag it or leave it inconclusive. An inconclusive review contributes no flagged-answer cost. Other independently recorded work can still count.
- Several flagged replies can refer to one turn. The app counts overlapping work once. A new review can reduce the estimate even when you keep every chat.
- The high estimate values work and eligible waiting at your hourly rate. If rework tokens are included, the app adds up to 25% of each category’s time value, based on the recorded tokens and reference prices. Set the hourly value and currency in **Settings → Money and time**.

## Use project skills

A **fix** records one correction. A **skill** is a procedure the assistant can reuse. For example, “The report uses euros” is a correction. “Before sharing a report, check currency, period and totals against the source sheet” is a skill.

Open **Projects → Folders**. Search or filter by tool and check the full path, especially if two folders have the same name. Select **Optimize folder** to add shared notes, project instructions and six built-in skills. Open a new conversation in that folder. Existing conversations may keep the instructions they already loaded.

For a new project, start a local chat there. After the scan, select **Refresh projects**. To set it up before your first chat, expand **New project or missing from the list?** and choose **Add a project manually**. Confirm the folder that holds your work. The app writes the files there.

Open **Library → Built-in skills** to explore the six skills. Choose **Verify work before saying done** to try a check.

1. Start a new session in that project. In Codex, select `memory-check-verify-completion` in the skill picker or use `$memory-check-verify-completion` in the CLI or IDE. In Claude Code, use `/memory-check-verify-completion`.
2. Add your task, for example “Test the export on this version. Show the result and list anything you could not verify.” Ask which file the AI used. Keep each request focused on the relevant guide and case so the tool can read them in full.
3. Choose **Refresh projects** to check the files again. **Automatic for new chats** or **Project skills installed** describes the files on disk. **Notes seen** means a tool returned notes in a chat. Ask for the file used and the result of the check. Each AI client decides which instructions to read.

| Skill | What it helps the AI do |
| --- | --- |
| Use project memory | Read rules, confirmed decisions and approved fixes, then leave a handoff. |
| Keep instructions in force | Check that the current task follows the latest user instructions. |
| Carry corrections forward | Update a verified fact and recheck work based on the old value. |
| Verify work before saying done | Run relevant checks and record the actual results. |
| Check evidence behind claims | Open the source and verify the details used in an answer. |
| Resume after a context reset | Pick up from the last verified step. |

### Where a fix applies

| What you want | Where to go | What changes |
| --- | --- | --- |
| Keep two tasks in one folder separate | **Live → Set goal** | A goal and optional rule stay with this chat in Memory Check. Use **Change scope** when the task changes. While a goal is set, project saves from that chat are blocked. |
| Correct a specific mistake | **Live → Review fixes** | Check the suggestion and destination. The built-in draft is ready to use. Local AI can optionally adapt it before you approve it. |
| Create a skill | **Library → Create skill** | Give your AI instructions, a trigger and a way to verify the result. Select the destination project. |
| Apply a general rule | **Settings → Rules for all projects** | See what each rule changes in Codex or Claude Code. Check the files, tools and status, or turn the rule off. Scans never add personal chat text here. |

**Try a fix.** Suppose a response says an export passed without recording a test. Open the message, review the evidence and generate a fix. Ask the assistant to show the test and result before confirming an export. Save to the project only if this check belongs in other export tasks there. For a one-time instruction, choose **Save for this chat**, then **Copy scope change** or **Save chat Markdown** to take it into the conversation. Memory Check does not post messages for you.

**Apply once.** Select **Apply fixes in bulk** in Projects. Review the paths and changes. You can apply standard fixes, restore previously approved custom instructions in their own folders or do both.

**Apply after each scan.** Go to **Projects → Set up auto-apply**. Select the standard fixes you want, then choose all eligible folders, specific folders or specific chats. This starts off. When enabled it checks current matches and runs again after scans. All folders includes newly detected projects. The app skips web chats, sub-agents, disconnected projects and chats with a private goal.

**Check the destination.** A selected chat determines which findings can trigger a fix. The fix is saved to that chat’s project and may be used in other chats in the same folder. It can set up shared notes and built-in skills. Auto-apply uses standard instructions and leaves out your personal messages and AI drafts. To keep an instruction private to one chat, use **Set goal** instead.

**Stop auto-apply.** Turn it off in Projects to stop future additions. Open **Library → Saved fixes** to turn off a specific correction. A paused fix stays paused when a later scan finds the same issue.

**Reuse a custom skill.** Open **Library → My skills → Add to project**, check the content and the full destination path, then choose **Copy and turn on**. The second project gets an independent copy. Later edits stay in their respective projects.

**Choose how to write a skill.** Start with a task, use optional Local AI, import a skill, or use your own AI. With your own AI, review the brief, select **Copy brief**, paste it into your chosen tool and bring the response back. Select **Preview skill** and review the steps before saving. Anything you paste into another service is shared with that service. Keep credentials and unrelated private details out of the brief.

**See the files.** In an optimized folder, `AGENTS.md` and `CLAUDE.md` point to notes, a case index and procedures. These Markdown files are instructions. A separate agent does not start. Codex and Claude Code can read skills from `.agents/skills/` and `.claude/skills/`. Other tools vary in their support for project files. Check changes before committing or sharing a project folder.

**Turn off one item.** Open **Library → Saved fixes** or **Library → My skills**. Use **Turn off** for one item and **Turn on** to restore it. To remove the set from one folder, go to **Projects → View details → Remove project skills**. Chat scanning continues. Check the file list before sharing a project with other people.

### ChatGPT, Claude and other web chats

Open **Projects → Use with web chats**. Use the existing project files or save the Markdown preview. Review the rules, confirmed memory and handoff, plus the case note or playbook for your task. Add those files to ChatGPT project sources, Claude project knowledge or context, or attach them directly to a chat. Copy the setup prompt with your task and ask which rule and file the AI used. Save approved changes back to your project files and replace the old attachments when needed.

## Upgrade an existing installation

Close Memory Check, then install the download for your computer with the same operating-system account. Open Memory Check again to continue with the existing workspace. An in-place upgrade keeps the workspace, including its saved chats and settings.

From Memory Check 0.15.37 onward, compatible installations check GitHub daily by default while the app runs. Your saved preference is respected. The update button shows when a newer version is ready to download. Choose **Settings → Updates → Check for updates** to check immediately. After the download is verified, confirm installation and restart. You can enable **Download and install automatically** separately.

If a previous version has automatic checks off, check manually. Version 0.15.8 and other builds using the original updater need one manual upgrade to the current installer. On Linux, use the AppImage for in-app updates or install each DEB through the package manager.

When upgrading from an older browser extension, open its toolbar icon once or restart the browser completely. The updated extension checks for compatible updates in the app folder when idle. Separate ZIP copies need manual replacement. The connection card shows when a chat was last saved.
