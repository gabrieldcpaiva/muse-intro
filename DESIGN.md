# Design & Architecture Document (Phases 1 & 2)

## Phase 1: Information Architecture & Content Outline

### Walkthrough Sequence (7 Guided Chapters)
1. **Welcome & First Contact** — What Muse is, how it differs from a regular chatbot, where it lives (Muse Secure VM), how to reach it (iOS, Android, Mac, `muse.ai`, WhatsApp), availability & age (18+), and high-level pricing with caveats.
2. **Safety, Control & Trust First** — Why you are always the boss, the Sentinel approval system, what Muse cannot see (passwords, real card numbers via Link/Onelink one-time cards), what public docs say about isolation vs. upcoming Confidential VM, and honest real-world caveats (prompt injection, hallucinations, retailer blocks).
3. **Your First 10 Minutes (Interactive Setup)** — Signing in with a Meta Account, customizing Muse's name/voice/style, trying your first safe non-turn-by-turn conversation, connecting one service at a time, and watching Muse's browser.
4. **How Muse Thinks (Core Mental Model)** — The 5-step loop: **Goal → Plan → Act → Monitor → Seek Approval**. Background work, memory & "forget", proactive vs. reactive help.
5. **20 Progressive Use Cases (The Ladder)** — 4 difficulty bands (5 use cases each):
   - **Level 1 – Tiny Helpers** (Zero connectors needed; pure low-risk practice)
   - **Level 2 – Everyday Errands** (Light connectors like calendar/reminders or read-only email)
   - **Level 3 – Multi-Step Personal Projects** (Browser research, Spaces, artifacts, supervised bookings)
   - **Level 4 – Ongoing Goals & Light Automation** (Long-running plans, proactive check-ins, recurring routines — clearly badged where illustrative)
6. **Practical Tips & Gentle Gotchas** — Writing clear goals, staying in the loop, reviewing the activity log, privacy hygiene (narrow OS permissions, "Allow once" for spending/sending), and what to do when Muse gets stuck.
7. **Your Next Step (Closing Invitation)** — Start tiny, remember you're the boss, and direct pointers to official Meta Muse resources + full interactive Source Map.

### Gate 1 Check
- Every factual claim in Chapters 1–7 maps to `S1`–`S10` in `SOURCES.md`.
- Extrapolated use cases in Levels 3–4 are explicitly marked `illustrative: true` with a visible badge.

---

## Phase 2: Interaction & Visual Design

### Visual & Tone System ("Kind Storybook Companion")
- **Palette:**
  - Warm parchment background (`#FAF6F0`), soft cream cards (`#FFFDF9`), gentle sand borders (`#E9DFD3`)
  - Deep warm ink text (`#2B2623`) and muted cocoa secondary text (`#5F564F`) — all meeting WCAG AA (≥ 4.5:1 contrast)
  - Playful primary accent: **Warm Coral Berry** (`#D95D4E`, hover `#BF493B`)
  - Secondary gentle accents: **Soft Sage** (`#4E8A6E`), **Storybook Lavender** (`#7465B8`), **Honey Gold** (`#C98A2E`)
- **Typography:** Clean, friendly rounded/humanist system font stack (`'Fraunces', 'Georgia', serif` for whimsical storybook headings; `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` for ultra-legible body copy — zero external font dependencies required, graceful system fallbacks).
- **Shapes & Motion:** Generous border-radii (`18px`–`24px`), soft layered shadows, custom inline storybook SVG spot illustrations (a friendly glowing lantern/companion motif), and quiet micro-interactions that fully respect `prefers-reduced-motion: reduce`.

### Walkthrough & Interactive Patterns
- **Default Sequential Flow + Jump Navigation:** A sticky top progress bar shows current chapter & overall percentage; a collapsible chapter rail/drawer lets readers jump anywhere while "Previous / Next Chapter" buttons guide beginners step by step.
- **Interactive Learning Widgets:**
  1. **Chatbot vs. Agent Toggle** (Ch 1): Compare how a regular chatbot vs. Muse handles the same request.
  2. **Sentinel Approval Simulator** (Ch 2): Safe, hands-on practice card where the user plays the boss—choosing *Allow Once*, *Always Allow*, or *Deny* on realistic scenarios (sending an email, buying concert tickets, reading a calendar) and getting gentle feedback on best practices.
  3. **"Try Saying It" Conversation Sandbox** (Ch 3): Pick a beginner starter prompt and see how Muse responds without waiting for turn-by-turn pauses.
  4. **Interactive 5-Step Mental Model Stepper** (Ch 4): Click through *Goal → Plan → Act → Monitor → Seek Approval* with a concrete dinner-party example.
  5. **20 Use-Case Ladder** (Ch 5): Filter by Level 1–4, expand any card to see *Why it's useful*, *What you might say*, *What Muse typically does*, *What you approve*, and *Try this next*, plus a "Mark as tried / saved" checklist.
  6. **"Where this comes from" Provenance Affordance:** Every chapter includes a lightweight, expandable *"Where these facts come from"* panel citing exact Source IDs, dates, and links, plus a dedicated Sources modal/section.

### Accessibility & Offline Baseline
- Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`), sequential headings (`h1` → `h2` → `h3`), skip-to-content link, `aria-expanded`, `aria-current`, `aria-live="polite"` for interactive feedback, visible `:focus-visible` outlines, and full keyboard operability.
- Service Worker (`sw.js`) caches all core assets (`index.html`, `styles.css`, `data.js`, `app.js`, `manifest.webmanifest`, `icons/icon.svg`) for offline reading after first load.
