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

1. On the first screen, use **Choose apps** to review the detected tools. **Connect local apps** starts the local scan. For a limited test, choose **Import one file** and pick a supported file containing only the conversation you want to check. A file can contain more than one chat.
2. On Windows or Mac, open **Browser** and select the browser profile where you use AI. Follow the [browser connection guide](BROWSER-CONNECTIONS.md) to verify the extension and save your first chat.
3. Use the filters in Overview to check a tool or date range. Open **Live** for recent chats or **Fixes** for suggested actions.
4. On supported devices, open **Settings → Local AI** for local review. The app downloads the model and runtime after you enable them. The default model takes about 5.7 GB, plus the runtime.

## Set the date range from a chart

**Money lost** in Overview combines the estimated value of time and rework tokens in the selected period. It is a high estimate. Your actual subscription bill can be different. Select the total to see the breakdown.

Open the calendar on the Overview timeline or on a detailed chart. Choose a preset or enter both dates. In Overview, select a column to zoom to its dates. In a detailed timeline, select one column or drag across a range, then select **Zoom to these dates**. The charts share the same work period and keep the AI and model filters. Select **All time** in the calendar to reset the dates.

## Use project skills

A skill is a short procedure your AI can follow when it encounters a particular problem. For instance, if it keeps saying “done” without checking the result, ask it to test the current version and show what passed, what failed and what it could not test.

Open **Fixes → One project**. Search by project name or filter by tool. Check the full path, especially if two folders have the same name. Select **Optimize folder** to add shared notes and six skills for Codex and Claude Code there. Start a new chat in that folder. Past messages stay unchanged and the skills work with Local AI off.

For a new project, start a local chat there. After the scan, select **Refresh projects**. To set it up before your first chat, expand **New project or missing from the list?** and choose **Add a project manually**. Confirm the folder that holds your work. The app writes the files there.

Select **How to use the skills** for examples and optional commands. Choose **Verify work before saying done** to try a check.

1. Start a new session in that project. In Codex, select `memory-check-verify-completion` in the skill picker or use `$memory-check-verify-completion` in the CLI or IDE. In Claude Code, use `/memory-check-verify-completion`.
2. Add your task, for example “Test the export on this version. Show the result and list anything you could not verify.” Ask which file the AI used. Keep each request focused on the relevant guide and case so the tool can read them in full.
3. Select **Refresh projects** if a skill is missing. **Automatic for new chats** confirms that project instructions are in place. **Notes seen** means a tool returned notes in a chat. To check the outcome, ask the assistant which file it used and what it verified.

| Skill | What it helps the AI do |
| --- | --- |
| Use project memory | Read rules, confirmed decisions and approved fixes, then leave a handoff. |
| Keep instructions in force | Check that the current task follows the latest user instructions. |
| Carry corrections forward | Update a verified fact and recheck work based on the old value. |
| Verify work before saying done | Run relevant checks and record the actual results. |
| Check evidence behind claims | Open the source and verify the details used in an answer. |
| Resume after a context reset | Pick up from the last verified step. |

### Where a fix applies

- **One chat** starts with a finding. **Generate fix** opens a draft for review. You can tailor it with Local AI before saving. **Save fixes** adds the built-in checks directly to the displayed project. **Review fix** shows a saved fix. The original conversation stays intact.
- **One project.** Memory Check links the assistant instructions to shared Markdown files for rules, confirmed decisions, case notes and handoffs. The skill folders are created under `.agents/skills/` and `.claude/skills/` in that project. **Disconnect** asks for confirmation before removing the sections and skill files Memory Check created. Your own text, existing skills, shared notes and approved cases stay in the folder.
- **Custom skills** lets you write your own instructions for a single folder. Select **Create skill** next to its name. For example, enter “Review a release” and tell the assistant to compare the release notes with the test report before sharing. Specify what counts as proof and what to leave for the next chat. Check the folder name on the confirmation button.
- **Manage** in the project card shows the instructions for that folder. Open **Steps and files** for a custom skill. **Turn off** removes its active instructions and keeps a copy in Memory Check. **Turn on** restores it. Start a new chat to test the change.
- **All projects** offers general checks on this device. **Enable built-in checks** adds checks for sources and evidence of completion. Scans no longer add repeated phrases from your conversations to general rules. Use **See files and undo** to review older changes and **Turn off** to remove an existing check.

### ChatGPT, Claude and other web chats

Open **Fixes → One project → Use with web chats**. Use the existing project files or save the Markdown preview. Review the rules, confirmed memory and handoff, plus the case note or playbook for your task. Add those files to ChatGPT project sources, Claude project knowledge or context, or attach them directly to a chat. Copy the setup prompt with your task and ask which rule and file the AI used. Save approved changes back to your project files and replace the old attachments when needed.

## Upgrade an existing installation

Close Memory Check, then install the download for your computer with the same operating-system account. Open Memory Check again to continue with the existing workspace. An in-place upgrade keeps the workspace, including its saved chats and settings.

In Memory Check 0.15.37, compatible installations check GitHub daily by default while the app runs. Your saved preference is respected. The update button shows when a newer version is ready to download. Choose **Settings → Updates → Check for updates** to check immediately. After the download is verified, confirm installation and restart. You can enable **Download and install automatically** separately.

If a previous version has automatic checks off, check manually. Version 0.15.8 and other builds using the original updater need one manual upgrade to the current installer. On Linux, use the AppImage for in-app updates or install each DEB through the package manager.

When upgrading from an older browser extension, open its toolbar icon once or restart the browser completely. The updated extension checks for compatible updates in the app folder when idle. Separate ZIP copies need manual replacement. The connection card shows when a chat was last saved.
