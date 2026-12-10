# Connect browser chats

## Set up Chrome or Edge

1. In Memory Check’s first run, choose **AI websites** or **Both** and allow website chats. If you have already set up the app, use **Overview → Open browser setup** when shown, or **Connections → Browser chats**.
2. Select **Open Chrome extensions** or **Open Edge extensions** in Memory Check using your usual AI browser profile. This opens the extensions page and copies the app’s extension folder path.
3. Turn on **Developer mode** and select **Load unpacked**. In the folder picker, press **Alt+D** on Windows or **Command+Shift+G** on Mac, paste the path, and press Enter or Return. Select the folder. If Memory Check is already listed, switch it on and use **Reload** on its card.
4. Open an AI chat in the same signed-in browser profile or refresh a chat that is already open. Memory Check shows when the extension connects and when it saves the first chat.

If the extensions page does not open, enter `chrome://extensions` in Chrome or `edge://extensions` in Edge. Use **Copy folder path** in Memory Check to try the picker again.

## Save older chats

- **ChatGPT and Claude online** can read the regular chats returned by the websites. Open each site while signed in, keep those tabs open and leave Memory Check running. The tabs can stay in the background. **View website scan** shows progress, any pause requested by the site and the number of chats saved.
- **Cowork and other supported AI sites** save messages from conversations you open. For older data, go to **Connections → Import a web chat export**. ChatGPT and Claude support direct export import. Follow the in-app conversion instructions for other tools.

If a new scan is waiting for the browser and the tab is already open, refresh that tab in the Chrome or Edge profile that has Memory Check enabled. A previous scan’s totals stay visible with a **Previous scan** label until the browser reports on the new request. For Claude, **Open Claude online** takes you to the Library. Open a Cowork activity there to save the messages visible in it, including when the regular chat scan returns zero.
- Use **All time** to include saved chats whose dates are unavailable. Check the saved and omitted counts if a conversation is incomplete. An observation can hold up to 256 messages, 32,768 characters per message and 384 KiB of text.

## After an update

If you loaded the folder that Memory Check prepared, keep it in place. Open the extensions page and click **Reload** on the Memory Check card, then refresh any AI tabs already open. If you originally loaded an extracted ZIP, replace that folder’s files with the new ZIP before reloading.

If Chrome still lists **Extension context invalidated**, check whether it records a new error after you refresh the AI tab. Chrome keeps errors from earlier extension versions on the extension card. In Memory Check, **Connections → Browser chats** shows when the extension last connected and when each provider last saved a chat.

## Earlier previews

If your app only offers a ZIP in **Connections → Browser conversations**, save and extract it, then use **Load unpacked** to select the extracted folder that contains `manifest.json`. Enable each website in Memory Check. On versions with a **Connect this conversation** button in the browser extension, open a chat and use that button for each conversation you want to save.

## Coverage and privacy

Supported websites are ChatGPT, Claude, Microsoft Copilot’s consumer website, Gemini, Grok, DeepSeek, Perplexity and Le Chat. Local Claude Code and Codex chats use **Apps and folders**. Browser observations cover text that the website returns or displays. Estimates and reviews in Memory Check reflect the data it saved.

Memory Check checks desktop consent before saving a site’s chats and encrypts the saved text locally. Manage permissions under **Connections**, or pause new captures with **Read new chats** in **Settings → Data and privacy**.
