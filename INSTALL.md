# Memory Check — installing the development preview

These packages are for testing. Windows is unsigned. Mac apps use ad-hoc signatures; PKG installers are unsigned and not notarized. Windows or macOS may block them. Keep operating-system protections enabled; a checksum does not replace a trusted publisher signature.

## Choose one installer

- Windows x64: `Memory.Check_0.15.2_x64-setup.exe` — guided setup.
- Mac Apple Silicon (Apple M1, M2 or another M-series chip): `Memory-Check_0.15.2_apple-silicon.pkg` — guided setup. The aarch64 DMG is an alternative.
- Mac Intel: `Memory-Check_0.15.2_intel.pkg` — guided setup. The x64 DMG is an alternative.

On a Mac, open Apple menu → About This Mac. **Chip: Apple M…** means Apple Silicon; **Processor: Intel** means Intel. Install either the PKG or the DMG for your architecture, not both. With a DMG, copy Memory Check to Applications before launching it.

Download from the release in this repository. Compare the file's SHA-256 with that release's `SHA256SUMS.txt`. Do not mix files or manifests from different releases. PowerShell: `Get-FileHash -Algorithm SHA256 -LiteralPath 'path-to-downloaded-file'`. With GNU sha256sum, place the manifest and all listed packages in one folder and run `sha256sum -c SHA256SUMS.txt`.

## First launch

1. Review the detected local history folders. Exclude folders you do not want and explicitly authorize the selected sources. You may continue without connecting any source. Operating-system file permissions still apply.
2. Local AI, monitoring in the background, starting at sign-in, tool output and local-app histories are separate optional choices. They start off.
3. If you enable Local AI, Memory Check downloads the approved model (about 5.7 GB) and its runtime. Follow the download and startup state in **Settings → Local AI**. You do not install llama separately or run terminal commands.
4. A completed download is not the same as a successful model startup. Wait for the runtime/backend state and for the reviewed count to increase. Recorded counts can appear before AI review finishes; a partial review is not exhaustive coverage.
5. For ChatGPT or Claude web chats, use the guided JSON/ZIP import in Connections. Signing into a web account does not automatically connect its full history. Imported files are snapshots; new web conversations require a new import in this version.

If setup or model startup fails, record the application version, operating system, architecture and exact error code. Do not send chat contents, keys, private database files or account credentials.

## What was qualified

The release notes list the exact source revision and platform CI results. CI checks include synthetic UI/permission regressions and installer install/launch gates. They do not certify every device, every provider export, physical-Mac inference or suspend/resume. Do not promise universal compatibility or bug-free operation.

## Later versions

In Settings → Updates, use Check now or enable Check automatically for daily checks. On 0.15.2, download and installation require confirmation; fully automatic installation is planned for 0.15.3. Updates preserve saved data, permissions and the local AI pack. Versions without an updater need one manual upgrade. An app that cannot start may require installer repair. Normal Windows uninstall retains saved data and model files; use the application privacy controls for explicit data deletion.

---

## Istruzioni rapide in italiano

Scegli **Windows x64**, **Mac Apple Silicon** oppure **Mac Intel**. Sul Mac controlla menu Apple → Informazioni su questo Mac: Chip Apple M… = Apple Silicon; Processore Intel = Intel. Per un'installazione guidata usa il PKG della tua architettura; il DMG è un'alternativa, non un secondo passaggio.

Apri l'app, controlla le cartelle trovate ed autorizza solo quelle volute. L'AI locale è facoltativa: se la abiliti, l'app scarica modello (circa 5,7 GB) e runtime. Guarda avanzamento e stato in Settings → Local AI. Non serve installare llama a parte. Attendi che il modello risulti avviato e che il numero di elementi esaminati aumenti.

ChatGPT e Claude sul web si importano da export JSON/ZIP guidati, senza sincronizzazione automatica dell'account. Questi installer sono candidati di sviluppo, non ancora firmati/notarizzati per una distribuzione senza avvisi. Mantieni attive le protezioni del sistema. In Settings → Updates usa Check now oppure attiva i controlli giornalieri. Nella 0.15.2 conferma poi download e installazione della versione nuova; dati, autorizzazioni e pacchetto AI vengono conservati.
