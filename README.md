# SCAM-X — PAUSE BEFORE YOU ACT

A mobile-first voice-first digital safety prototype.

## Prototype scope
- Text input and optional browser speech recognition (Hindi locale).
- Explainable heuristic scoring across warning-signal groups, with matched phrases shown.
- Plain-language safety guidance.
- No server, account, API key or external AI required.

## Important limitation
SCAM-X is an educational prototype. Keyword rules are not a verified scam classifier and can miss scams or flag legitimate messages. Do not use the result as the sole basis for financial or safety decisions.

## Run
Open `index.html` in a modern browser. For microphone features, browsers may require HTTPS or localhost and microphone permission. GitHub Pages provides HTTPS when published.

## Deploy on GitHub Pages
1. Create a public repository named `scam-x`.
2. Upload these files to the repository root.
3. Open Settings → Pages.
4. Choose deployment from branch `main`, folder `/ (root)`.
5. Save and wait for the site URL.

## Privacy
Text is analysed in the browser by the included JavaScript and is not sent to a server. Speech recognition, when available, may be handled by the browser's speech service. Avoid entering personal or sensitive information.
