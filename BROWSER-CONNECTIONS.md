# Browser conversations — 0.15.6 preview

Memory Check now includes an **unpacked Chrome/Edge extension preview**. The app and extension stay in English. No GitHub token, cloud API key, account password or terminal setup is needed.

## Guida rapida in italiano

1. Installa Memory Check **0.15.6 o successiva**. Apri **Connections → Browser conversations** e premi **Save extension ZIP**.
2. Estrai lo ZIP in una cartella permanente. In Chrome apri `chrome://extensions`, in Edge `edge://extensions`: abilita **Developer mode**, scegli **Load unpacked** e seleziona la cartella che contiene `manifest.json`.
3. Torna in Memory Check, scegli il provider, leggi e seleziona il consenso, quindi premi **Enable ChatGPT**, **Enable Claude** o il pulsante del provider scelto.
4. Apri sul sito una conversazione salvata, clicca l'icona dell'estensione e **Connect this conversation**. Memory Check deve essere in esecuzione. I nuovi messaggi caricati in quella conversazione vengono acquisiti senza nuovi export.
5. Controlla stato, ultimo aggiornamento e conteggi nell'app. Per un'altra conversazione o un altro account collega nuovamente la pagina; per account diversi usa profili browser separati.

**Storico:** il login non collega automaticamente tutto l'account. Per acquisire una vecchia chat bisogna aprirla e caricarne i messaggi; i siti possono mostrare solo una parte dello storico. L'importazione degli export supportati resta disponibile per gli archivi storici. Usa **All time** quando il sito non fornisce la data originale.

**Compatibilità:** ChatGPT, Claude e Microsoft Copilot consumer hanno lettori dedicati in preview. Altri cinque lettori sono sperimentali. GitHub Copilot negli editor/CLI, Microsoft 365 Copilot, Safari e Firefox non sono coperti da questa estensione. Le verifiche con account reali dei provider restano da completare: i test dei lettori usano pagine di esempio e il trasporto locale è verificato separatamente.

Lo ZIP è una preview da caricare manualmente, non un'estensione già pubblicata negli store. Anche quando il desktop si aggiorna automaticamente, questa cartella va sostituita e ricaricata con **Reload**. Il testo osservato non espone contesto nascosto, costi/token reali, allegati o strumenti interni del provider; i verdetti AI che richiedono queste prove non vengono eseguiti sulle sole osservazioni browser.

## Connect an open conversation

1. Install Memory Check **0.15.6** and open **Connections → Browser conversations**.
2. Save the extension ZIP using the button in that panel and extract it to a permanent folder.
3. Open Chrome's `chrome://extensions` or Edge's `edge://extensions`, enable Developer mode, select **Load unpacked**, then choose the extracted folder containing `manifest.json`. Pin the extension if convenient. This is a developer preview, not a Store installation.
4. In Memory Check's Browser conversations panel, explicitly enable only the providers you want to connect. The app registers the local browser bridge for this computer account.
5. Open a saved conversation on the chosen service and click **Connect this conversation** in the extension. Keep Memory Check running. The extension records stable messages loaded in that connected tab; it does not read other tabs automatically.
6. Watch the connection state, last observation, recorded/undated counts and omitted text in Memory Check. Use **All time** for messages whose original dates are unavailable. A failed connection is not proof of an empty history.

After navigating to another conversation or changing accounts, reconnect explicitly. Use separate browser profiles for different accounts. **Stop** in the extension stops new observations. Disconnecting a provider in Memory Check revokes access and removes its browser observations and derived results; that is a separate data-deletion action.

## Compatibility

| Service | Preview scope |
| --- | --- |
| ChatGPT, Claude, Microsoft Copilot on the consumer website | Dedicated browser adapters; real authenticated-site qualification remains pending |
| Gemini, Grok, DeepSeek, Perplexity, Le Chat | Experimental browser adapters |
| GitHub Copilot in an IDE/CLI, Microsoft 365 Copilot | Separate integrations are required; not supplied by the consumer Copilot adapter |
| Safari, Firefox, provider desktop apps | Not supported by this browser preview |
| Native Claude Code/Codex histories | Existing local-folder discovery, manual connections and richer analysis remain available |

## What this preview can establish

It captures rendered message text, conversation counts and repeated instructions. It cannot infer an account's full history, hidden context, real provider billing/token usage, attachments, actual tool execution or unexposed compactions. Full-context local-AI verdicts and file/tool-execution findings are not run on these text-only browser observations. The same dashboard distinguishes unavailable evidence instead of inventing zeros or dates.

To recover an older online conversation, open it and load its older messages, then connect it. Some services only render a subset even after scrolling; only what the page supplies can be captured. For account-wide historical snapshots, the supported export/import route remains available. Signing into a provider does not grant Memory Check an account-wide history API. Overlapping browser captures and exports are not automatically merged across accounts and can duplicate totals; the app warns when both source types are authorized.

Each observation is bounded to 256 messages, 32,768 characters per message and 384 KiB of text. Omissions are reported. Conflicting branches replace the active snapshot rather than being blindly concatenated; up to eight encrypted revisions are retained.

## Local handling and updates

The extension requests `activeTab`, `scripting`, `storage` and `nativeMessaging`; it has no persistent website permissions, cookies or browser-history access. No external network service is added. Conversation text is not stored in extension storage; accepted text is encrypted in Memory Check's local archive. Messages themselves can contain sensitive text: inspect what you connect. Redaction cannot guarantee removal of every secret.

An ordinary desktop update or uninstall retains saved data and local AI files. The unpacked extension folder **does not update through the desktop updater**: save a newer ZIP, replace that extracted folder and use **Reload** on the extensions page. Chrome Web Store/Edge Add-ons distribution needs the publisher account, verified Store item identity and review; it is not published by this preview.

The extension ID is pinned to the preview native-host allowlist. Do not edit the manifest key or register arbitrary extension IDs. Page-layout changes may require an adapter update; these adapters have authored DOM and real local transport tests, not a guarantee of every provider account or page variation.
