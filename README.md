# A Gentle Walkthrough of Meta Muse

A self-contained, whimsical, beginner-first interactive Progressive Web App (PWA) that teaches absolute beginners everything important about **Meta Muse**—Meta’s personal AI agent—from first contact to everyday use, grounded in dated primary and independent sources.

## How to Open & View

### Option 1: Open directly
Open `index.html` in any modern web browser (Chrome, Firefox, Safari, or Edge). No build step, no backend, and no external scripts are required.

### Option 2: Run with a local server (enables PWA offline caching)
```bash
python3 -m http.server 8080
```
Then visit `http://localhost:8080` in your browser. After the first load, the Service Worker (`sw.js`) caches the core guide for offline reading.

## What’s Included
- `index.html` — Complete 7-chapter guided walkthrough with interactive widgets (Chatbot vs. Muse toggle, Sentinel Approval Simulator, "Try Saying It" chat sandbox, 5-Step Mental Model stepper, 20-Use-Case Ladder, and Provenance panels).
- `styles.css` — Warm storybook visual system, mobile-first responsive layout (320px to desktop), high-contrast palette, and `prefers-reduced-motion` support.
- `data.js` & `app.js` — Embedded Source Map (`S1`–`S10`), 20 progressive use cases, and zero-dependency interactive logic with local progress persistence.
- `sw.js`, `manifest.webmanifest`, `icons/icon.svg` — Offline-capable PWA assets.
- `SOURCES.md` — Full Source Map with URLs, dates, and conservative gap-handling notes.
- `DESIGN.md` — Phase 1 Information Architecture & Phase 2 Interaction/Visual Design notes.
- `TEST_REPORT.md` — Phase 4 Verification & Test Report.
