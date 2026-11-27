# English Grammar & Use of English Workbook (B1–C2)

[![CI](https://github.com/OscarVcode/english-grammar-workbook/actions/workflows/ci.yml/badge.svg)](https://github.com/OscarVcode/english-grammar-workbook/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-1B2A4A.svg)](LICENSE)
[![CEFR Levels](https://img.shields.io/badge/CEFR-B1%20%C2%B7%20B2%20%C2%B7%20C1%20%C2%B7%20C2-B45309.svg)](#complete-syllabus-24-units--384-exercises--cefr-b1c2)
[![Web & Mobile PWA](https://img.shields.io/badge/Web%20%26%20Mobile-100%25%20Offline%20PWA-059669.svg)](#web--mobile-cross-platform-experience)
[![Built with Google Gemini 4](https://img.shields.io/badge/Built%20with-Google%20Gemini%204%20(Antigravity)-4285F4.svg)](#license--ai-model-attribution)

An open-source, **100% local and offline-first Progressive Web App (PWA)** designed as an interactive **English Grammar & *Use of English* Workbook** aligned with **CEFR B1 through C2** in full English immersion across **Desktop Web** and **Mobile (iOS & Android)**.

---

## What Is This Application?

This project is a distraction-free English grammar workbook built for independent learners who want structured, rigorous practice without subscriptions, cloud accounts, ads, internet requirements, or external API keys.

It blends two proven pedagogical formats:
1. **Structured Grammar Study Sheets**: concise `Sections A–D`, side-by-side comparison tables, register notes, and highlighted *Watch out* pitfall callouts.
2. **Progressive Workbook Drills**: 384 original exercises with instant validation, grammatical explanations, and direct links back to the exact rule.

Out of the box, all progress, drafts, mistake tracking, and custom exercise packs run **100% locally** in your browser (`IndexedDB`) with **no login screen and no backend required**.

---

## Web & Mobile Cross-Platform Experience

The interface adapts automatically between a **Two-Page Desktop Workbook** and a **Native-Feeling Mobile App** that installs offline on both computers and phones:

| Feature | Desktop Web (`>= 1024px`) | Mobile PWA (`< 1024px` — iOS & Android) |
| :--- | :--- | :--- |
| **Layout** | **Two-Page Editorial Spread:** sticky *Grammar Study Sheet* on the left + *Exercises* sheet on the right. | **Sticky Top Segmented Switcher (`Study Sheet \| Exercises`)** showing live completion counts. |
| **Quick Rule Lookup** | Side-by-side reading and instant section highlight via `→ See Section X`. | **Floating `Peek Rules` Button:** opens a smooth slide-up reference drawer (and jumps straight to `Section A/B/C` when tapping `→ See Section X`) without losing scroll position or typed answers. |
| **Exam / Focus Mode** | **Exam Mode Toggle:** hides the theory sheet in 1 click so you can test yourself under exam-like conditions. | Focused single-column view tailored for fast thumb navigation. |
| **Navigation** | Collapsible left sidebar with live **Overall Mastery `%`**, CEFR level filters, and active mistake badge. | **Thumb-friendly Bottom Navigation Bar** (`Syllabus`, `Practice`, `Mistakes`, `Install`) with `env(safe-area-inset-bottom)` support for full-screen standalone launch. |
| **Typing & Keyboard** | Press `Enter` in any blank or transformation box to check immediately. | **Grammar-safe mobile inputs** (`autocorrect="off"`, `autocapitalize="off"`, `spellcheck="false"`) plus automatic curly-apostrophe normalization (`’` → `'`). |
| **100% Offline Install** | 1-click desktop app installation via Chrome, Edge, Brave, or Safari (*Add to Dock*). | Local Wi-Fi installation (`npm run start:lan`) via *Add to Home Screen* (iOS) or *Install App* (Android). |

---

## Complete Workbook Functionalities

### 1. Five Authentic Exercise Engines
- **Gap-Fill (Open & Guided Cloze):** Inline underlined blanks rendered directly inside sentences, with optional bracketed prompts such as `(not / see)`.
- **Key Word Transformations:**
  - Enforces exact usage of the **unchanged uppercase key word**.
  - Displays a **live word-count pill** following standard exam counting conventions (`can't` and `cannot` count as 1 word; other apostrophe contractions such as `don't`, `hadn't`, `I've` count as 2 words; hyphenated words count as 1 word).
  - Supports **`0 / 1 / 2` partial credit** when one half of the target structure is accurate.
- **Word Formation:** Morphological stem derivation from the uppercase root word displayed in the margin (e.g., `MAINTAIN` → `maintenance`).
- **Error Correction (*Right or Wrong?*):** One-tap **`Correct (OK)`** toggle when a sentence is already grammatical, or rewrite the erroneous span / full sentence.
- **Multiple Choice Nuance:** Four subtle options testing grammar, aspect, collocation, and register.

### 2. Smart Answer Evaluator & Rule Back-References
- Expands contractions and full forms automatically (`hadn't / had not`), supports optional words, and handles punctuation/whitespace cleanly.
- Every checked answer displays accepted solution(s), a concise grammatical explanation, and a clickable **`See Section A/B/C`** link that scrolls to and highlights the exact rule.

### 3. Local Persistence, Pencil Erase & Spaced Review Tools
- **Live Draft Autosave (`IndexedDB`):** Every keystroke saves locally right away (with automatic `localStorage` fallback), so switching tabs or closing the app never loses half-finished work.
- **Pencil Erase (`Erase` / `Erase Whole Unit`):** Wipe answers on a single exercise group or an entire unit to re-practice from scratch while preserving your historical best score.
- **Mistake Notebook (Spaced Mastery Queue):** Automatically captures every missed answer, shows your previous wrong attempt and miss count, and graduates items to **Mastered** once you answer them correctly **twice in a row**.
- **Quick Mixed Worksheet Generator:** Build custom `10`, `15`, or `20`-question practice sheets on demand filtered by any combination of CEFR levels (`B1–C2`) and exercise types.
- **Paper Light & Night Study Themes:** Warm editorial paper theme (`#FAF8F5`) and crisp dark slate Night Study mode switchable anytime.
- **Custom JSON Packs & Portable Progress Backups:** Download the starter template (`sample-workbook-pack.json`), import schema-validated custom `.json` unit packs, and export/restore portable `.json` progress backups between your computer and phone.

---

## Complete Syllabus (24 Units · 384 Exercises · CEFR B1–C2)

| CEFR Level | Units Covered |
| :--- | :--- |
| **B1** *(Intermediate)* | **1.** Present Perfect Simple vs Continuous & Past Simple · **2.** Narrative Tenses & Past Habits (`used to` / `would`) · **3.** Future Forms in Context · **4.** Modals of Obligation, Prohibition & Advice · **5.** First & Second Conditionals (`unless`, `in case`, `provided`) · **6.** Defining/Non-Defining Relative Clauses & Core Passive |
| **B2** *(Upper-Intermediate / FCE)* | **7.** Third & Mixed Conditionals + Wishes & Regrets · **8.** Past Modals of Deduction, Speculation & Criticism · **9.** Advanced Passive & Causative Constructions · **10.** Gerunds & Infinitives with Meaning Shifts · **11.** Reported Speech & Reporting Verb Structures · **12.** Contrast, Purpose & Result Linkers + Word Formation |
| **C1** *(Advanced / CAE)* | **13.** Negative & Restrictive Inversion (`Never before`, `Hardly...when`, `Not until`) · **14.** Cleft Sentences & Fronting for Emphasis · **15.** Participle Clauses & Reduced Clauses · **16.** Formal & Inverted Conditionals (`Should you`, `Were they to`, `Had it not been for`) · **17.** Unreal Past, Mandative Subjunctive & Hedging · **18.** Complex Quantifiers, Determiners & Dependent Prepositions |
| **C2** *(Proficiency / CPE)* | **19.** Subtle Modal & Aspectual Nuances (`may well`, `was to have done`, `will/would`) · **20.** Ellipsis, Substitution & Discourse Cohesion · **21.** Nominalisation & High-Register Restructuring (`by virtue of`, `on no account`) · **22.** C2 Multi-Shift Key Word Transformations · **23.** Pied-Piping & Advanced Subordinators (`whereby`, `insofar as`, `albeit`) · **24.** C2 Mastery Mixed Diagnostic |

---

## Step-by-Step Local Setup Guide (Desktop & Mobile)

Running locally from this repository requires **zero accounts, zero API keys, and zero external services**. When `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are unset (default on a fresh clone), the app boots straight into **100% local offline mode**.

### 1. Prerequisite
Install **[Node.js](https://nodejs.org/)** (**v18 LTS or newer** — works on macOS, Windows, and Linux).

### 2. Download the Repository
- **Option A (with Git):**
  ```bash
  git clone https://github.com/OscarVcode/english-grammar-workbook.git
  cd english-grammar-workbook
  ```
- **Option B (without Git):** Click **Code → Download ZIP** at the top of this GitHub page, unzip the folder, and open a terminal inside it.

### 3. Install Dependencies
```bash
npm install
```

### 4. Run & Install as an Offline Desktop App (macOS / Windows / Linux)
```bash
npm run start:local
```
Open `http://localhost:4173` in Chrome, Edge, Brave, or Safari and click **Install App** in the address bar (in macOS Safari: **File → Add to Dock**). Once installed, it launches as a standalone desktop window and works 100% offline.

*(If you also configured `.env.local` for cloud testing and want to force standalone offline mode without login, run `npm run start:offline` or `npm run dev:offline`.)*

### 5. Install on Mobile (iPhone / Android) over Local Wi-Fi
```bash
npm run start:lan
```
1. Note the local network URL printed in the terminal (for example, `http://192.168.1.XX:4173`).
2. Open that URL on your phone while connected to the same Wi-Fi network.
3. Tap **Share → Add to Home Screen** (iOS Safari) or **Install App** (Android Chrome).
4. Open it from your home screen — all 24 units and assets are precached by the Workbox Service Worker for **100% offline study**.

### 6. Developer & Verification Commands
```bash
npm run dev          # Start Vite development server with hot reload
npm run dev:offline  # Start Vite dev server forcing 100% local offline mode (no login)
npm run test         # Run full Vitest suite (evaluator, pack validator, cloud sync, login, and 384-item curriculum check)
npm run build        # Type-check and build production PWA bundle + Service Worker into /dist
```

---

## Optional Private Cloud Sync & Email OTP Login (Supabase + Vercel)

If you deploy your own private instance on **Vercel** with **Supabase**:
1. Copy `.env.example` to `.env.local` (for local testing) or configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in your Vercel Project Environment Variables.
2. Apply [`supabase/schema.sql`](supabase/schema.sql) in your Supabase SQL Editor and insert authorized email addresses into `public.allowed_emails`.
3. Deploy the allowlist-guarded Edge Function [`supabase/functions/request-otp/index.ts`](supabase/functions/request-otp/index.ts) (`--no-verify-jwt`), optionally set `SITE_URL` in Edge Function secrets, and include `{{ .Token }}` in **Supabase Auth → Email Templates → Magic Link** so users receive a 6-digit verification code by email.
4. Once enabled, users enter their email → receive a one-time code → sign in with lossless bidirectional sync between local `IndexedDB` and Supabase Postgres (protected by Row-Level Security).

---

## Legal, Content & Trademark Disclaimer

- **Original Educational Content:** All application code, grammar explanations, tables, and all 384 workbook exercises were written as original educational material for this open-source project; no copyrighted textbook passages or official past examination papers are reproduced.
- **CEFR Standard Attribution:** Proficiency levels (`B1`, `B2`, `C1`, `C2`) align with the *Common European Framework of Reference for Languages (CEFR)* developed by the Council of Europe.
- **Non-Affiliation & Trademarks:** This is an independent open-source project and is **not** affiliated with, endorsed by, sponsored by, or approved by Cambridge University Press & Assessment or the Council of Europe. Any examination or reference names mentioned to describe target proficiency levels (such as *B2 First / FCE*, *C1 Advanced / CAE*, *C2 Proficiency / CPE*, or *Grammar in Use*) are registered trademarks of their respective owners.

---

## License & AI Model Attribution

- **License:** Released under the **[MIT License](LICENSE)**. Anyone is free to download, study with, modify, and redistribute this software provided the copyright and attribution notice is preserved.
- **Author & AI Model:** Created by **Óscar Vinaja ([@OscarVcode](https://github.com/OscarVcode))** using **Google Gemini 4** in **Google Antigravity**.
