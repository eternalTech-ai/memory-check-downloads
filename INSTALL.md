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

If you choose a DMG from the release, open it and drag Memory Check to Applications. Use one installer format.

## Linux x86-64

1. Download the AppImage or the DEB from the current release.
2. For AppImage, open the file properties, allow it to run as a program and open the file. For DEB, open it with your package manager and start Memory Check from Applications.
3. Use an unlocked desktop Secret Service keyring and choose local AI history folders or import a chat export.

On Linux, use the AppImage for in-app updates. Install a new DEB through your system package manager.

## Get your first results

1. In Memory Check, approve the local chat folders you want included. Overview shows the chats saved so far.
2. On Windows or Mac, open **Browser** and select the browser profile where you use AI. Follow the [browser connection guide](BROWSER-CONNECTIONS.md) to verify the extension and save your first chat.
3. Use the filters in Overview to check a tool or date range. Open **Live** for recent chats or **Fixes** for suggested actions.
4. On supported devices, open **Settings → Local AI** for local review. The app downloads the model and runtime after you enable them. The default model takes about 5.7 GB, plus the runtime.

## Set the date range from a chart

**Money lost** in Overview combines the estimated value of time and rework tokens in the selected period. It is a high estimate. Your actual subscription bill can be different. Select the total to see the breakdown.

Open the calendar on the Overview timeline or on a detailed chart. Choose a preset or enter both dates. In Overview, select a column to zoom to its dates. In a detailed timeline, select one column or drag across a range, then select **Zoom to these dates**. The charts share the same work period and keep the AI and model filters. Select **All time** in the calendar to reset the dates.

## Use project skills

A skill is a short procedure your AI can follow when it encounters a particular problem. For instance, if it keeps saying “done” without checking the result, ask it to test the current version and show what passed, what failed and what it could not test.

Open **Fixes → One project**. Memory Check finds projects in your local chats automatically. Search by name or filter by Codex or Claude Code. Check the path on the card, then choose **Activate skills**. This adds shared notes and six skills to that project. Your chat history stays unchanged. This works with Local AI off.

For a new project, start a local chat there. After the scan, select **Refresh projects**. To set it up before your first chat, expand **New project or missing from the list?** and choose **Add a project manually**. Confirm the folder that holds your work. The app writes the files there.

To see an example, choose **Verify work before saying done** in the skill list. Open **Preview SKILL.md** for the instructions.

1. Start a new session in that project. In Codex, select `memory-check-verify-completion` in the skill picker or use `$memory-check-verify-completion` in the CLI or IDE. In Claude Code, use `/memory-check-verify-completion`.
2. Add your task, for example “Test the export on this version. Show the result and list anything you could not verify.” Ask which file the AI used. Keep each request focused on the relevant guide and case so the tool can read them in full.
3. Use **Refresh projects** if a skill is missing. **6 of 6 ready** means the files passed verification. **Notes seen** opens a chat where a tool returned project instructions. Some reads leave no trace. Check the AI’s answer for evidence that it followed the instructions.

| Skill | What it helps the AI do |
| --- | --- |
| Use project memory | Read rules, confirmed decisions and approved fixes, then leave a handoff. |
| Keep instructions in force | Check that the current task follows the latest user instructions. |
| Carry corrections forward | Update a verified fact and recheck work based on the old value. |
| Verify work before saying done | Run relevant checks and record the actual results. |
| Check evidence behind claims | Open the source and verify the details used in an answer. |
| Resume after a context reset | Pick up from the last verified step. |

### One chat, one project or all chats

- **One chat.** In **Fixes → One chat**, select a conversation to view **Fix it now** in Live. Check the destination and choose **Apply to project**. For a custom preview, use **Draft with local AI** and review it before saving. These notes guide future chats in the same project. Past messages stay intact.
- **One project.** Memory Check links the assistant instructions to shared Markdown files for rules, confirmed decisions, case notes and handoffs. The skill folders are created under `.agents/skills/` and `.claude/skills/` in that project. **Disconnect** asks for confirmation before removing the sections and skill files Memory Check created. Your own text, existing skills, shared notes and approved cases stay in the folder.
- **Future chats.** **Fix automatically** applies available built-in checks for sources and proof of completion. It can then add eligible instructions repeated across two different chats. Personal facts and one-off instructions need review. Switching it off pauses future additions. Use **See files and undo** to undo an earlier change.

### ChatGPT, Claude and other web chats

Open **Fixes → One project → Use with web chats**. Use the existing project files or save the Markdown preview. Review the rules, confirmed memory and handoff, plus the case note or playbook for your task. Add those files to ChatGPT project sources, Claude project knowledge or context, or attach them directly to a chat. Copy the setup prompt with your task and ask which rule and file the AI used. Save approved changes back to your project files and replace the old attachments when needed.

## Upgrade an existing installation

Close Memory Check, then install the download for your computer with the same operating-system account. Open Memory Check again to continue with the existing workspace. An in-place upgrade keeps the workspace, including its saved chats and settings.

For later releases open **Settings → Updates → Check for updates**. You can also enable automatic checks or installation. Install the current package manually once if your old build still uses the first updater trust, including version 0.15.8.

When upgrading from an older browser extension, open its toolbar icon once or restart the browser completely. The updated extension checks for compatible updates in the app folder when idle. Separate ZIP copies need manual replacement. The connection card shows when a chat was last saved.
