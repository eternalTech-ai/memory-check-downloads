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

1. On **Start your first scan**, leave **Apps on this computer** on to find supported saved histories automatically. If you also select **AI websites**, choose **Scan and set up browsers** and follow the extension guide in your browser profile. With websites off, choose **Connect local apps** or **Enable auto-scan**. Use **More options** for individual choices and **Connections** to change them later.
2. For a smaller trial, choose **Import one file**. Only chats included in that file are imported. A single archive can contain many conversations. For live website capture, follow the [browser guide](BROWSER-CONNECTIONS.md) in the profile where you use AI.
3. Open **Overview** and check the date range and **AI sources**. Select a problem to see the evidence. In **Live**, choose a recent chat and open **Review fixes** when suggestions are available. **Set goal** keeps the current task separate from other chats in the same folder.
4. On supported devices, open **Settings → Local AI** for local review. The app downloads the model and runtime after you enable them. Check the download size and model in the app before enabling it. Scanning and the built-in skills work without that download.

### My tool is missing

The setup catalog shows supported tools. **Overview** shows what your connected sources actually supplied. Start with **All AI** and **All time**. Check **Connections** for paused sources and processing progress.

- **Local auto-scan** looks for readable histories from Gemini CLI, Antigravity, GitHub Copilot CLI, Copilot in VS Code, Cursor, Qwen Code, OpenCode, Cline, Roo Code, Kilo Code, Continue, Goose, Crush, Kimi CLI, Ollama, LM Studio, Jan, Open WebUI and AnythingLLM. A local model alone may have no saved history. Antigravity needs readable transcripts.
- **Codex, Claude Code & files** lists local history folders and file imports. Use **Add history folder** when you save local sessions outside the usual location. A grant for one folder covers only that folder.
- **Browser chats** uses the extension. Gemini on the web and Gemini CLI have separate records. The same applies to Claude online and Claude Code. Check the [website coverage table](BROWSER-CONNECTIONS.md#what-each-connection-reads) before expecting older chats.
- **Search this computer** helps you find other local histories. Review the paths before adding them.

## Read a finding

**Overview** and **Problems** start on **Rate**. Select **Count** to see totals. Use the same date, model and source filters when comparing two results.

| Finding | What to check |
| --- | --- |
| Missing sources | How many answers with specific details lacked a matching source in the records? |
| Missing file reads | Did an answer name or cite a file without a recorded read? |
| Missing proof | Did the AI report success with no recorded action, no test run or a failed check? |
| Flagged claims | Among replies reviewed by Local AI, how many lacked support or conflicted with the evidence? |
| Forgot what you said | How often did your messages correct something the AI had been told or shown? |
| Repeated instructions | How often did you have to give an instruction again? |

One answer can have several findings. Each percentage uses the group shown for that row. An incomplete transcript can leave a source or an action out. Under **Problems**, expand **Cases in your chats** to inspect the examples before choosing a fix. You can change the number of cases per page.

Expand **Chat length** to filter by AI tool and issue. Each bar shows the share of recent chats with a matching issue, grouped by the number of messages you sent. One chat counts once even if it has several findings. Longer conversations offer more chances for a problem to appear.

## Set the date range from a chart

**Estimated time lost** in Overview combines rework and eligible waiting in the selected period. Select the hours for a breakdown. The value beside it estimates the time and additional AI usage. Your actual bill can differ.

Open the calendar on the Overview timeline or on a detailed chart. Choose a preset or enter both dates. In Overview, select a column to zoom to its dates. In a detailed timeline, select one column or drag across a range, then select **Zoom to these dates**. The charts share the same work period and keep the AI and model filters. Select **All time** in the calendar to reset the dates.

### How estimates change

Open **Overview** and select the help icon next to **Estimated time lost**. Compare the same dates, sources and models. The breakdown shows your estimated work and waiting, the hourly rate and the token value that was included.

- A missing source is a reason to check a reply. The app looks for the specific statement and checks it against the available evidence. A question about a rule can have a different meaning from an instruction.
- Local AI reviews selected replies in the background. It starts with stronger clues. If a reply needs another look, the high estimate can include possible rechecking time. The review alone adds no flag to Live. A later result can change the estimate.
- Turn off Local AI in the sidebar or in **Settings → Local AI** to stop model work. Basic scanning and the built-in skills still work.
- Several flagged replies can refer to one turn. The app counts overlapping work once. A new review can reduce the estimate even when you keep every chat.
- The high estimate values work and eligible waiting at your hourly rate. If rework tokens are included, the app adds up to 25% of each category’s time value, based on the recorded tokens and reference prices. Set the hourly value and currency in **Settings → Money and time**.

## Use project skills

A **fix** records one correction. A **skill** is a procedure the assistant can reuse. For example, “The report uses euros” is a correction. “Before sharing a report, check currency, period and totals against the source sheet” is a skill.

Open **Fixes → Folders**. Search or filter by tool and check the full path, especially if two folders have the same name. Select **Optimize folder** to add shared notes, project instructions and six built-in skills. Open a new conversation in that folder. Existing conversations may keep the instructions they already loaded.

For a new project, start a local chat there. After the scan, select **Refresh projects**. To set it up before your first chat, expand **New project or missing from the list?** and choose **Add a project manually**. Confirm the folder that holds your work. The app writes the files there.

Open **Library → Built-in skills** to explore the six skills. **Fix templates** starts with a problem and points to a matching skill. **My skills** lists your own instructions. **Saved fixes** lists corrections by folder. If two rows have the same title, check the full path before changing either one.

1. Start a new session in that project. In Codex, select `memory-check-verify-completion` in the skill picker or use `$memory-check-verify-completion` in the CLI or IDE. In Claude Code, use `/memory-check-verify-completion`.
2. Add your task, for example “Test the export on this version. Show the result and list anything you could not verify.” Ask which file the AI used. Keep each request focused on the relevant guide and case so the tool can read them in full.
3. Choose **Refresh projects** to check the files again. Installed skills are available to new chats in that folder. Each AI client chooses which instructions to read. Ask it to show the file and the result of the check. For other tools, copy the example directly into a chat.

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

**Apply once.** Select **Apply fixes in bulk** in **Fixes**. Review the paths and changes. You can apply standard fixes, restore previously approved custom instructions in their own folders or do both.

**Apply after each scan.** Go to **Fixes → Set up auto-apply**. Select the standard fixes you want, then choose all eligible folders, specific folders or specific chats. This starts off. When enabled it checks current matches and runs again after scans. All folders includes newly detected projects. The app skips web chats, sub-agents, disconnected projects and chats with a private goal.

**Check the destination.** A selected chat determines which findings can trigger a fix. The fix is saved to that chat’s project and may be used in other chats in the same folder. It can set up shared notes and built-in skills. Auto-apply uses standard instructions and leaves out your personal messages and AI drafts. To keep an instruction private to one chat, use **Set goal** instead.

**Check later chats.** With auto-apply enabled, open **Similar issues** in **Fixes** once later chats are available. Compare the same type of finding in new chats in the same folder. A recurrence is a reason to check the evidence. A quiet period alone cannot prove that a skill was used.

**Strengthen a fix if it repeats** is optional. When a later chat matches the same automatic fix, Memory Check can add an extra built-in check. Custom and paused fixes stay unchanged.

**Control future saves.** Use **Edit auto-apply → Exclude folders** or **Exclude chats** for exceptions. **Turn off auto-apply** stops future additions. An existing correction stays in its own folder until you turn it off.

**Reuse a custom skill.** Open **Library → My skills → Add to project**, check the content and the full destination path, then choose **Copy and turn on**. The second project gets an independent copy. Later edits stay in their respective projects.

**Choose how to write a skill.** Start with a task, use optional Local AI, import a skill, or use your own AI. With your own AI, review the brief, select **Copy brief**, paste it into your chosen tool and bring the response back. Select **Preview skill** and review the steps before saving. Anything you paste into another service is shared with that service. Keep credentials and unrelated private details out of the brief.

**See the files.** In an optimized folder, `AGENTS.md` and `CLAUDE.md` point to notes, a case index and procedures. These Markdown files are instructions. A separate agent does not start. Codex and Claude Code can read skills from `.agents/skills/` and `.claude/skills/`. Other tools vary in their support for project files. Check changes before committing or sharing a project folder.

**Choose what to turn off**

- **Live → Pause for chat** pauses suggestions and new project saves from that conversation. Use **Paused · Resume** to undo it. An AI can still read shared folder files or remember instructions it loaded earlier.
- **Library → Saved fixes** or **My skills** controls one item in the folder shown. **Turn on** restores it there. A copy in another folder has independent settings.
- **Fixes → Folders → View details → Turn off folder** removes managed skills and instruction links for that folder. Notes and approved cases remain. Review the path before confirming.
- **Fixes → Folders → Turn off all skills** lists the affected folders and stops auto-apply. Scans and separate **Rules for all projects** remain available. Turn folders back on individually.

### ChatGPT, Claude and other web chats

Open **Fixes → Use with web chats**. Use the existing project files or save the Markdown preview. Review the rules, confirmed memory and handoff, plus the case note or playbook for your task. Add those files to ChatGPT project sources, Claude project knowledge or context, or attach them directly to a chat. Copy the setup prompt with your task and ask which rule and file the AI used. Save approved changes back to your project files and replace the old attachments when needed.

## Upgrade an existing installation

Close Memory Check, then install the download for your computer with the same operating-system account. Open Memory Check again to continue with the existing workspace. An in-place upgrade keeps the workspace, including its saved chats and settings.

From Memory Check 0.15.37 onward, compatible installations check GitHub daily by default while the app runs. Your saved preference is respected. When a newer release is found, the bell changes to a download arrow marked **Update**. You can also choose **Settings → Updates → Check for updates**. Once the verified download says **Ready**, confirm installation and restart. **Download and install automatically** is a separate choice.

If a previous version has automatic checks off, check manually. Version 0.15.8 and other builds using the original updater need one manual upgrade to the current installer. On Linux, use the AppImage for in-app updates or install each DEB through the package manager.

When upgrading from an older browser extension, open its toolbar icon once or restart the browser completely. The updated extension checks for compatible updates in the app folder when idle. Separate ZIP copies need manual replacement. The connection card shows when a chat was last saved.
