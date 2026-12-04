# Memory Check — installing the development preview

These packages are for testing. Windows is unsigned. Mac apps use ad-hoc signatures; PKG installers are unsigned and not notarized. Windows or macOS may block them. Keep operating-system protections enabled; a checksum does not replace a trusted publisher signature.

## Choose one installer

- Windows x64: `Memory.Check_0.15.3_x64-setup.exe` — guided setup.
- Mac Apple Silicon (Apple M1, M2 or another M-series chip): `Memory-Check_0.15.3_apple-silicon.pkg` — guided setup. The aarch64 DMG is an alternative.
- Mac Intel: `Memory-Check_0.15.3_intel.pkg` — guided setup. The x64 DMG is an alternative.

On a Mac, open Apple menu → About This Mac. **Chip: Apple M…** means Apple Silicon; **Processor: Intel** means Intel. Install either the PKG or the DMG for your architecture, not both. With a DMG, copy Memory Check to Applications before launching it.

Download from the release in this repository. Compare the file's SHA-256 with that release's `SHA256SUMS.txt`. Do not mix files or manifests from different releases. PowerShell: `Get-FileHash -Algorithm SHA256 -LiteralPath 'path-to-downloaded-file'`. With GNU sha256sum, place the manifest and all listed packages in one folder and run `sha256sum -c SHA256SUMS.txt`.

## First launch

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

1. Review the detected local history folders. Exclude folders you do not want and explicitly authorize the selected sources. You may continue without connecting any source. Operating-system file permissions still apply.
2. Local AI, monitoring in the background, starting at sign-in, tool output and local-app histories are separate optional choices. They start off.
3. If you enable Local AI, Memory Check downloads the approved model (about 5.7 GB) and its runtime. Follow the download and startup state in **Settings → Local AI**. You do not install llama separately or run terminal commands.
4. A completed download is not the same as a successful model startup. Wait for the runtime/backend state and for the reviewed count to increase. Recorded counts can appear before AI review finishes; a partial review is not exhaustive coverage.
5. For ChatGPT or Claude web chats, use the guided JSON/ZIP import in Connections. Signing into a web account does not automatically connect its full history. Imported files are snapshots; new web conversations require a new import in this version.

If setup or model startup fails, record the application version, operating system, architecture and exact error code. Do not send chat contents, keys, private database files or account credentials.

## What was qualified

The release notes list the exact source revision and platform CI results. CI checks include synthetic UI/permission regressions and installer install/launch gates. They do not certify every device, every provider export, physical-Mac inference or suspend/resume. Do not promise universal compatibility or bug-free operation.

## Later versions

In Settings → Updates, use Check for updates or enable Check automatically for daily checks. On 0.15.3, automatic installation is a separate optional choice. Otherwise choose Download update and then Install and restart. Existing 0.15.2 clients confirm their first upgrade manually. Updates preserve saved data, permissions and the local AI pack. Versions without an updater need one manual upgrade. An app that cannot start may require installer repair. Normal Windows uninstall retains saved data and model files; use the application privacy controls for explicit data deletion.

---

## Istruzioni rapide in italiano

Scegli **Windows x64**, **Mac Apple Silicon** oppure **Mac Intel**. Sul Mac controlla menu Apple → Informazioni su questo Mac: Chip Apple M… = Apple Silicon; Processore Intel = Intel. Per un'installazione guidata usa il PKG della tua architettura; il DMG è un'alternativa, non un secondo passaggio.

Apri l'app, controlla le cartelle trovate ed autorizza solo quelle volute. L'AI locale è facoltativa: se la abiliti, l'app scarica modello (circa 5,7 GB) e runtime. Guarda avanzamento e stato in Settings → Local AI. Non serve installare llama a parte. Attendi che il modello risulti avviato e che il numero di elementi esaminati aumenti.

ChatGPT e Claude sul web si importano da export JSON/ZIP guidati, senza sincronizzazione automatica dell'account. Questi installer sono candidati di sviluppo, non ancora firmati/notarizzati per una distribuzione senza avvisi. Mantieni attive le protezioni del sistema. In Settings → Updates usa Check for updates oppure attiva i controlli giornalieri. Nella 0.15.3 puoi scegliere separatamente l’installazione automatica; altrimenti conferma download e installazione. Dalla 0.15.2 conferma il primo aggiornamento. Dati, autorizzazioni e pacchetto AI vengono conservati.

## Missing recent chats or multiple Claude folders

Open **Connections**, always visible in the top bar. Every connected folder lists its full path, availability, collection state, last check and **Latest recorded message** date. A check performed today on an old archive does not mean newer account conversations are included.

1. Click **Find folders again** to refresh standard/configured local profiles. New candidates still need your permission.
2. Click **Add history folder**, choose **Claude Code** or **Codex**, then **Add a custom folder**. Select the location containing its history files; compatible subfolders are included. Choose the recovery period, authorize the selected location and click **Connect and start**. Repeat for other drives/profiles. Existing connections stay connected.
   In the Mac folder picker, **Command + Shift + G** lets you enter a hidden location such as `~/.claude/projects`. Choose the actual location used by your profile; a project settings folder alone may contain no chats.
3. For an existing limited capture period, use **Recover all local history**. New installations already start with all available history in their selected folders. This recovers older/undated local records; it does not connect a cloud account.
4. Check for paused collection, unavailable drives or access denied. On Mac, reselect the folder and approve the operating-system prompt; if necessary check System Settings → Privacy & Security → Files and Folders. Memory Check must be open or running in its opted-in background mode to collect new changes.
   If the folder's latest message is recent but the charts show an older period, choose **All time** and clear application/model filters. Display filters and the history-recovery scope are separate controls.
5. Claude/ChatGPT browser chats require an export and **Import a web chat export**. Importing an older export cannot include later conversations. A project settings directory is not necessarily a conversation-history directory. Automatic discovery does not search arbitrary disks or bypass file permissions.

## Replacing old app copies

On Windows, run the current guided installer with the same account. The installed previous-name app is removed using its own uninstaller; saved data is retained. If the previous program cannot close or uninstall, setup stops with an explanation instead of silently leaving a second active installation.

On Mac, use the PKG for your architecture and open **/Applications/Memory Check.app**. Recognized, validly signed older DeTwin app bundles at the known Applications locations are archived outside Applications. Other arbitrary copies are retained for review. Replace an old Dock shortcut with the installed Applications copy. A DMG is an alternative copy-to-Applications route and does not run the PKG retirement hook.

A normal update or reinstall retains chats, results, folder grants, models and preferences. Reinstalling the program is different from erasing its saved workspace. Original Claude/Codex histories are never deleted by these installers. Do not delete the vault key to retry setup.

If Updates reports “Wait a moment before trying the update again”, the workspace was busy and installation did not start. Wait briefly, choose Retry update check, then Download update and Install and restart. Do not delete saved data or the vault key to retry.
