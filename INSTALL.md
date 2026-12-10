# Install Memory Check

Choose a release from the [official downloads](https://github.com/eternalTech-ai/memory-check-downloads/releases). The release page lists its version and signing status.

## Start here

1. **Windows** — run the x64 `.exe` and choose **Finish** to open Memory Check. You can also find it in **Start**.
2. **Mac** — open **About This Mac** from the Apple menu. Choose the **Apple Silicon** PKG if it shows an Apple chip, or the **Intel** PKG if it shows an Intel processor. Open the PKG, then open **Memory Check** from **Applications**. If you choose a DMG instead, drag the app into **Applications** first.
3. **Choose where you use AI.** Select **Apps on this computer**, **AI websites** or **Both**. Review the folders or websites and confirm what you want to connect.
4. **For AI websites**, follow **Connect Chrome or Edge** when it appears. Memory Check opens the extensions page, copies the folder path and checks for the first saved chat. If you skip this step or your version opens directly to the workspace, see the [browser setup guide](BROWSER-CONNECTIONS.md).
5. **Optional local AI** is under **Settings → Local AI**. The app guides the download and startup. You can start reading saved chats while this runs.

## Development previews

For an explicitly approved preview test, first verify the official release source
and checksum. If macOS blocks an unverified developer, try opening the package or
installed app, then check **System Settings → Privacy & Security → Open Anyway**.
Only approve that individual download if you trust it; this does not notarize it.
See [Apple's documented per-app approval](https://support.apple.com/en-us/102445).
If the alert reports malware, damage or revoked authorization, stop and report it.

Windows SmartScreen may offer **Run anyway** for an unrecognized file. Managed
policies or Smart App Control can block unsigned files completely; ask your IT
administrator rather than changing organization policy or disabling protection.
See [Microsoft's signing and reputation guidance](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation).

## Check setup

- **Overview** shows the chats already saved. Use the source and date filters to check one tool or period.
- **Local AI** downloads about 5.7 GB for the default model, plus a runtime. Wait for the runtime to be ready and for the reviewed count to increase.
- To verify a download manually, compare its SHA-256 with the value in that release. On Windows, use `Get-FileHash -Algorithm SHA256 -LiteralPath 'path-to-downloaded-file'`.
- When reporting a setup problem, include the app version, platform, chip and exact error message. Leave chat contents and credentials out of the report.

## What was qualified

The release notes list the exact source revision and platform CI results. CI checks include synthetic UI/permission regressions and installer install/launch gates. They do not certify every device, every provider export, physical-Mac inference or suspend/resume. Do not promise universal compatibility or bug-free operation.

## Later versions

In Settings → Updates, use Check for updates or enable Check automatically for daily checks. On 0.15.8, automatic installation is a separate optional choice. Otherwise choose Download update and then Install and restart. Existing 0.15.2 clients confirm their first upgrade manually. Updates preserve saved data, permissions and the local AI pack. Versions without an updater need one manual upgrade. An app that cannot start may require installer repair. Normal Windows uninstall retains saved data and model files; use the application privacy controls for explicit data deletion.

## Missing recent chats or multiple Claude folders

Open **Connections**, always visible in the top bar. Every connected folder lists its full path, availability, collection state, last check and **Latest recorded message** date. A check performed today on an old archive does not mean newer account conversations are included.

1. Click **Find folders again** to refresh standard/configured local profiles. New candidates still need your permission.
2. Click **Add history folder**, choose **Claude Code** or **Codex**, then **Add a custom folder**. Select the location containing its history files; compatible subfolders are included. Choose the recovery period, authorize the selected location and click **Connect and start**. Repeat for other drives/profiles. Existing connections stay connected.
   In the Mac folder picker, **Command + Shift + G** lets you enter a hidden location such as `~/.claude/projects`. Choose the actual location used by your profile; a project settings folder alone may contain no chats.
3. For an existing limited capture period, use **Recover all local history**. New installations already start with all available history in their selected folders. This recovers older/undated local records; it does not connect a cloud account.
4. Check for paused collection, unavailable drives or access denied. On Mac, reselect the folder and approve the operating-system prompt; if necessary check System Settings → Privacy & Security → Files and Folders. Memory Check must be open or running in its opted-in background mode to collect new changes.
   If the folder's latest message is recent but the charts show an older period, choose **All time** and clear application/model filters. Display filters and the history-recovery scope are separate controls.
5. For ChatGPT or Claude online, use the [browser setup guide](BROWSER-CONNECTIONS.md) to start the supported website scan or import an export. An export reflects the date it was created.

## Replacing old app copies

On Windows, run the current guided installer with the same account. The installed previous-name app is removed using its own uninstaller; saved data is retained. If the previous program cannot close or uninstall, setup stops with an explanation instead of silently leaving a second active installation.

On Mac, use the PKG for your architecture and open **/Applications/Memory Check.app**. Recognized, validly signed older DeTwin app bundles at the known Applications locations are archived outside Applications. Other arbitrary copies are retained for review. Replace an old Dock shortcut with the installed Applications copy. A DMG is an alternative copy-to-Applications route and does not run the PKG retirement hook.

A normal update or reinstall retains chats, results, folder grants, models and preferences. Reinstalling the program is different from erasing its saved workspace. Original Claude/Codex histories are never deleted by these installers. Do not delete the vault key to retry setup.

If Updates reports “Wait a moment before trying the update again”, the workspace was busy and installation did not start. Wait briefly, choose Retry update check, then Download update and Install and restart. Do not delete saved data or the vault key to retry.

## Search beyond the usual folders (0.15.8)

Open Connections → Search this computer → Start computer search. This searches accessible connected local drives and nested folders, including Downloads, Documents, hidden profiles and unpacked backups. It recognizes compatible Claude Code/Codex JSONL headers and named Codex history databases, including arbitrarily named containing folders. It does not import ZIP archives as live folders; use Import a web chat export for supported cloud exports.

The confirmation explains the small file-header reads: at most 64 KiB / 32 initial JSONL records or the format header of named Codex history databases. Discovery does not upload content or connect a new source. Progress lists checked folders/files and found locations. Stop search retains results already found. Review found folders opens the normal consent dialog; choose All if you want all available history, review the selected paths and explicitly authorize them.

The search covers accessible folders on connected local drives and reports incomplete results after a stop, access error or limit (256 directory levels / 5,000 results). **Add history folder** remains available for a specific location. Use browser setup or an export for online conversations.

Folders already covered by an enabled connection for the same history format are excluded from new connection proposals, including nested session/archive directories. Other drives and sibling locations remain available. A disconnected location requires fresh consent to reconnect.
