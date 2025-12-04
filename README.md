# Custom ChatGPT Themes

As a fun project, i built a Chrome extension that lets you apply and customize color themes for the ChatGPT web interface.

The extension includes:
- Quick presets (Purple, Blue, Green, Orange, Red, Pink, Dark)
- A settings page where you can fine-tune colors using color pickers
- A dynamically-injected CSS stylesheet that applies your chosen colors
- Persistent storage using Chrome `storage.sync` so preferences follow you across Chrome sessions/devices (if sync is enabled)

Installation (development)

1. Open Chrome and go to `chrome://extensions/`.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select this folder (`custom-chatgpt-themes`).

Usage

- Click the extension icon to open the popup and pick a quick theme.
- Open **Full Settings** from the popup to customize colors and save a custom theme.
- Changes apply immediately to `https://chatgpt.com` pages.

How it works

- `scripts/inject-theme.js` runs at `document_start` and injects CSS generated from stored color variables.
- The options page (`options.html`) writes chosen colors into `chrome.storage.sync`.
- The popup (`popup.html`) lets you quickly switch themes.

Preparing to push to GitHub

1. Create a new empty repository on GitHub (do not add README or .gitignore there if you plan to push your local files).
2. In PowerShell, run the following commands (replace `<REMOTE_URL>` with your GitHub repo URL):

```powershell
cd "c:\Users\shree\OneDrive\Desktop\random projects from github\custom-chatgpt-themes"
git init
git add .
git commit -m "Initial commit: ChatGPT Theme Customizer"
git branch -M main
git remote add origin <REMOTE_URL>
git push -u origin main
```

Notes

- The extension is Manifest V3 and uses `chrome.storage.sync` for persistence.
- If you plan to publish to the Chrome Web Store, review store policies and follow publishing steps.

License

MIT
