# BridgeTalk — Indian Sign Language Translator

An offline-ready web prototype for bidirectional Indian Sign Language (ISL) communication.

## Files Included
- `index.html` — Main layout (Translator, 8 Objectives, Architecture, Learning Module)
- `style.css` — Responsive blue/white glassmorphic UI styles
- `app.js` — Camera access, 21-point demo overlay, Text-to-Sign avatar animations, Web Speech API (English, Kannada, Hindi)
- `manifest.json` & `sw.js` — Progressive Web App (PWA) configuration for offline caching

## How to Run Locally
1. Extract this folder and open it in VS Code.
2. Run with **Live Server** (or `python -m http.server 8000`).
3. Open `http://localhost:8000` in Chrome/Edge to allow camera and offline Service Worker features.
