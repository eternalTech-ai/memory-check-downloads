# Connect ChatGPT and other AI websites

**For live chats on Windows and macOS**, use Chrome, Microsoft Edge, Brave, Chromium or Vivaldi. **For Safari, Firefox or Linux**, import a ChatGPT or Claude export from a file.

## What each connection reads

| Site | Available with the extension |
| --- | --- |
| ChatGPT | Accessible history and open chats in the signed-in account. |
| Claude | Regular chat history in the current workspace and visible messages in open chats and Cowork tasks. |
| Microsoft Copilot | Supported conversations you open on the website. Copilot in VS Code is a separate local source. |
| Gemini, Grok, DeepSeek, Perplexity and Le Chat | Visible messages in conversations you open. These readers are experimental and depend on the site layout. |

**Allowed** means you enabled a site. For proof that capture works, look for a saved chat and its time. **No regular chats** can appear even when a Cowork conversation has been saved. Switch to the correct Claude workspace and choose **Read again**. If a chat stays unavailable, check the website and try the export route below.

## Import ChatGPT chats from Safari or Firefox

1. Open ChatGPT in your usual browser. In your account menu, open **Settings → Data controls → Export data** and confirm the request.
2. Download the ZIP from the email ChatGPT sends. Keep it as a ZIP.
3. In Memory Check, open **Connections → Codex, Claude Code & files → Import a web chat export**. Choose **ChatGPT**, select the ZIP and authorize the import.

The import adds the conversations included in that file. To bring in newer conversations, download and import a newer export. The same dialog guides you through a Claude export. ChatGPT Business and Enterprise do not offer the personal self-service export. [OpenAI's export instructions](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data)

## Connect once for live chats

1. At first launch, **AI websites** starts browser setup. You can also open **Connections → Browser chats** later. Check which sites are allowed and turn off any you want to exclude. Selecting a website still requires a connected browser profile to read chats.
2. Open **How to connect the extension** and select the browser you use for AI. Use the same profile where you are signed in. If the extensions page does not open, paste the address shown in the app, such as `edge://extensions` for Microsoft Edge.
3. Turn on **Developer mode**, choose **Load unpacked** and select the folder Memory Check prepared. On Mac, press **Command + Shift + G** in the folder picker, paste the path from Memory Check, press Return and select the folder. If Memory Check is already listed, select **Reload** on its card.
4. Open or refresh a signed-in chat on one of the sites you turned on. Check the extension status and first saved chat in Memory Check.

## Follow a website scan

Keep Memory Check, the connected browser and a signed-in AI tab open. The tab can stay in the background. ChatGPT and Claude report history scan progress separately. In **Browser chats**, look for **Past chats** under each site. They can run in parallel. Each site reads up to 250 chats per batch with a pause between batches. A website may ask Memory Check to wait before continuing. Check the saved and unavailable counts separately. A completed scan can still have gaps.

**What fits in a capture.** A browser conversation snapshot holds up to 256 messages and 384 KiB of text, with up to 32,768 characters per message. Long conversations, unfinished replies and unloaded messages can have omissions. The browser store retains up to eight encrypted versions per chat, with limits of 10,000 chats and 512 MiB overall. These are browser capture limits. Keep your original exports if you need an archive.

To capture a Cowork conversation, open it in your connected browser. Memory Check saves the visible messages there. Regular Claude history and Cowork access appear separately.

To pause new reading and keep saved chats, use the extension's **Pause** control. Turning off a site in **Browser chats** asks you to confirm deletion of that site's saved browser chats.

## After an app update

**Installed from the folder prepared by Memory Check**. When moving from an older extension, open the Memory Check toolbar icon once with the app running, or completely quit and reopen the browser. Refresh AI tabs that were already open. Check the last saved message in Live.

From 0.3.15 onward, the extension checks for a newer verified bundle in that folder and can reload when idle if permissions and supported sites are unchanged. If Browser still shows **Update**, open the extensions page in the same browser profile, choose **Reload** beside Memory Check and refresh the chat tabs.

**Installed from a separate ZIP**. Extract the latest extension and use **Load unpacked** on the updated folder. Recheck the website permissions and Live in each browser profile you use.

If a managed browser restricts extensions, ask the device administrator or use the export path above.
