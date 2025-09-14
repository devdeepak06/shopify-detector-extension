# Shopify Detector Extension

## Installation (Developer / Unpacked)

1. Create a folder `shopify-detector-extension` and copy the files from this package into it (manifest.json, contentScript.js, serviceWorker.js, styles.css, popup.html, popup.js, icons/*).
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" (top-right toggle).
4. Click "Load unpacked" and select the `shopify-detector-extension` folder.
5. The extension should appear in the toolbar. Visit any website to test — the extension will run automatically on page load.

## How it works

- The content script runs on every page load and tries to detect Shopify using multiple heuristics (global `window.Shopify`, meta tags, presence of `cdn.shopify.com` script URLs, etc.).
- If detected, a small banner will be injected at the top of the page reading **"Built with Shopify"**.
- The content script notifies the background/service worker, which updates the extension icon for the active tab.
- You can click the extension icon to open a popup which shows the detected status.

## Notes and Limitations

- Detection is heuristic-based. While the heuristics are robust, it's possible for false negatives (private/custom setups) or false positives in rare cases.
- Some pages may block content scripts (extensions) or heavily modify `document.scripts` — detection may then fail.
- The banner is intentionally lightweight and removable by clicking the ✕ button.

## Customization

- You can update `styles.css` to change the banner style.
- Add more heuristics to `contentScript.js` (for example, checking for Shopify-specific DOM structures or Liquid comments) to improve detection.