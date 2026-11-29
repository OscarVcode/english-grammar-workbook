# English Grammar & Use of English Workbook (B1–C2)

[![CI](https://github.com/OscarVcode/english-grammar-workbook/actions/workflows/ci.yml/badge.svg)](https://github.com/OscarVcode/english-grammar-workbook/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-1B2A4A.svg)](LICENSE)
[![CEFR Levels](https://img.shields.io/badge/CEFR-B1%20%C2%B7%20B2%20%C2%B7%20C1%20%C2%B7%20C2-B45309.svg)](#complete-syllabus-64-atomic-units--768-exercises--cefr-b1c2)
[![Web & Mobile PWA](https://img.shields.io/badge/Web%20%26%20Mobile-100%25%20Offline%20PWA-059669.svg)](#web--mobile-cross-platform-experience)
[![Built with Google Gemini 4](https://img.shields.io/badge/Built%20with-Google%20Gemini%204%20(Antigravity)-4285F4.svg)](#license--ai-model-attribution)

An open-source, **100% local and offline-first Progressive Web App (PWA)** designed as an interactive **English Grammar & *Use of English* Workbook** aligned with **CEFR B1 through C2** in full English immersion across **Desktop Web** and **Mobile (iOS & Android)**.

---

## What Is This Application?

This project is a distraction-free English grammar workbook built for independent learners who want structured, rigorous practice without subscriptions, cloud accounts, ads, internet requirements, or external API keys.

Following official **CEFR / English Grammar Profile** and **Spanish EOI (RD 1041/2017)** progression standards, each unit focuses on **one single grammatical concept** (~10–14 minutes per unit) instead of cramming multiple unrelated tenses together:
1. **Structured Grammar Study Sheets**: concise `Sections A–C`, side-by-side comparison tables, register notes, and highlighted *Watch out* pitfall callouts.
2. **Progressive Workbook Drills**: 768 original exercises across 64 single-focus units with instant validation, grammatical explanations, and direct links back to the exact rule.
3. **13 Block Consolidation Exams & 4 Full CEFR Level Mock Exams (B1–C2)**: cumulative end-of-block diagnostics plus full written mock exams (Reading Comprehension, Use of English, Written Mediation, and Writing) evaluated **100% locally offline at zero cost** with a 4-band rubric and annotated model answers.
4. **Irregular Verbs & Level Vocabulary (B1–C2)**: 145 irregular verbs organized by morphological family (`AAA`, `ABB`, `ABA`, `ABC`) with hide-column recall + 10-verb drills, alongside 240 curated CEFR vocabulary entries, collocations, word families, and contextual cloze quizzes.

Out of the box, all progress, drafts, mistake tracking, and custom exercise packs run **100% locally** in your browser (`IndexedDB`) with **no login screen and no backend required**.

---

## Web & Mobile Cross-Platform Experience

The interface adapts automatically between a **Two-Page Desktop Workbook** and a **Native-Feeling Mobile App** that installs offline on both computers and phones:

| Feature | Desktop Web (`>= 1024px`) | Mobile PWA (`< 1024px` — iOS & Android) |
| :--- | :--- | :--- |
| **Layout** | **Two-Page Editorial Spread:** sticky *Grammar Study Sheet* on the left + *Exercises* sheet on the right. | **Sticky Top Segmented Switcher (`Study Sheet \| Exercises`)** showing live completion counts. |
| **Quick Rule Lookup** | Side-by-side reading and instant section highlight via `→ See Section X`. | **Floating `Peek Rules` Button:** opens a smooth slide-up reference drawer (and jumps straight to `Section A/B/C` when tapping `→ See Section X`) without losing scroll position or typed answers. |
| **Exam / Focus Mode** | **Exam Mode Toggle:** hides the theory sheet in 1 click so you can test yourself under exam-like conditions. | Focused single-column view tailored for fast thumb navigation. |
| **Navigation** | Grouped left sidebar (*Course & Assessment*, *Reference & Lexis*, *Practice & Tools*), collapsible syllabus accordions (`Expand all / Collapse all`), and active badges. | **Thumb-friendly Bottom Navigation Bar** (`Syllabus`, `Exams`, `Vocab`, `Mistakes`, plus a `More` drawer for `Irregular Verbs`, `Quick Practice`, and `Install`) with `env(safe-area-inset-bottom)` support. |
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

### 3. Block Consolidation Exams & Full CEFR Level Mock Exams (`B1–C2`)
- **13 Block Consolidation Exams:** Embedded at the end of every collapsible thematic block (starting with the 24-question cumulative test across the 8 `B1 · Present & Past Time` units) with unit-by-unit diagnostic breakdowns linking straight back to any unit needing review.
- **4 Full Written Level Mock Exams (`B1`, `B2`, `C1`, `C2` — excluding Listening):**
  - **Paper 1 — Reading Comprehension (25%):** Multi-paragraph passages with inference/detail questions and gapped-paragraph extraction tasks.
  - **Paper 2 — Use of English (25%):** Contextual multiple-choice cloze, open cloze, word formation, and key word transformations.
  - **Paper 3 — Written Mediation (20%):** Structured source material cards summarised concisely into a reader-adapted message.
  - **Paper 4 — Writing Coproduction & Production (30%):** Guided letter/email/proposal + article/report/essay with live word counters, **100% local offline smart evaluator** (checkpoints, paragraph structure, connector & level-grammar scanner), interactive 4-band rubric, and annotated high-scoring model answers.

### 4. Irregular Verbs & Level Vocabulary (`B1–C2`)
- **Irregular Verbs Reference & Drill:** 145 verbs filtered by CEFR level (`B1–C2`) and vowel pattern (`AAA`, `ABB`, `ABA`, `ABC`), toggleable `Hide V2 / Hide V3` study columns, UK/US variants, common pitfall notes (`lie` vs `lay`, `rise` vs `raise`, `hang/hung` vs `hanged`), and a 10-verb principal-parts drill.
- **Level Vocabulary Explorer & Contextual Quiz:** 240 curated CEFR vocabulary items (`60` per level) covering topic lexis, phrasal verbs, collocations/idioms, and word families, paired with an interactive fill-in-the-blank quiz and mastery queue.

### 5. Local Persistence, Pencil Erase & Spaced Review Tools
- **Live Draft Autosave (`IndexedDB`):** Every keystroke saves locally right away (with automatic `localStorage` fallback), so switching tabs or closing the app never loses half-finished work.
- **Pencil Erase (`Erase` / `Erase Whole Unit`):** Wipe answers on a single exercise group or an entire unit to re-practice from scratch while preserving your historical best score.
- **Mistake Notebook (Spaced Mastery Queue):** Automatically captures every missed answer, shows your previous wrong attempt and miss count, and graduates items to **Mastered** once you answer them correctly **twice in a row**.
- **Quick Mixed Worksheet Generator:** Build custom `10`, `15`, or `20`-question practice sheets on demand filtered by any combination of CEFR levels (`B1–C2`) and exercise types.
- **Paper Light & Night Study Themes:** Warm editorial paper theme (`#FAF8F5`) and crisp dark slate Night Study mode switchable anytime.
- **Custom JSON Packs & Portable Progress Backups:** Download the starter template (`sample-workbook-pack.json`), import schema-validated custom `.json` unit packs, and export/restore portable `.json` progress backups between your computer and phone.

---

## Complete Syllabus (64 Atomic Units · 768 Exercises · CEFR B1–C2)

| CEFR Level | Units Covered (1 Single Focus per Unit) |
| :--- | :--- |
| **B1** *(22 Units · 264 Exercises)* | **Present & Past Time:** **1.** Present Simple vs Continuous · **2.** Past Simple · **3.** Past Continuous vs Past Simple · **4.** Past Habits with `used to` · **5.** Present Perfect (1): `ever/never/just/already/yet` & `been/gone` · **6.** Present Perfect (2): `for/since` vs Past Simple · **7.** Introduction to Present Perfect Continuous · **8.** Past Perfect Simple · **Future:** **9.** Plans & Arrangements (`going to` vs Present Continuous) · **10.** Predictions, Decisions & Timetables · **Modals, Conditionals & Passive:** **11.** Obligation, Prohibition & Advice · **12.** Ability, Permission & Present Possibility · **13.** Zero & First Conditionals (`if`/`unless`) · **14.** Second Conditional · **15.** Core Passive Voice · **Nouns, Adjectives & Clauses:** **16.** Comparatives, Superlatives & `(not) as...as` · **17.** `so`, `such`, `too` & `enough` · **18.** Quantifiers & Articles · **19.** Defining Relative Clauses · **20.** Core Verb Patterns (`-ing` vs `to`) · **21.** Indirect Questions & Question Tags · **22.** Basic Reported Speech |
| **B2** *(16 Units · 192 Exercises)* | **Aspect & Future:** **23.** Present Perfect Simple vs Continuous (Result vs Duration) · **24.** Narrative Tenses Combined · **25.** `used to`, `would` & `be/get used to + -ing` · **26.** Future Continuous & Future Perfect · **Hypotheticals & Past Modals:** **27.** Third Conditional · **28.** Mixed Conditionals & Condition Linkers · **29.** Wishes, Regrets & Preferences (`wish`, `would rather`, `high time`, `had better`) · **30.** Past Modals of Deduction & Speculation · **31.** Past Criticism & Absence of Necessity (`should have` / `needn't have` vs `didn't need to`) · **Voice, Patterns & Discourse:** **32.** Advanced Passive & Impersonal Reporting · **33.** Causative Structures (`have/get sth done`) · **34.** Gerunds & Infinitives with Meaning Shifts · **35.** Reporting Verbs & Structures · **36.** Non-Defining & Prepositional Relative Clauses · **37.** Concession, Purpose & Result Clauses · **38.** Word Formation: Prefixes & Derivational Suffixes |
| **C1** *(14 Units · 168 Exercises)* | **Inversion & Emphasis:** **39.** Negative Inversion (1): Frequency & Degree · **40.** Negative Inversion (2): Time & Correlatives · **41.** *It*-Cleft Sentences · **42.** *Wh*-Clefts & Emphatic Structures · **Reduced Clauses & Formal Conditionals:** **43.** Present & Past Participle Clauses · **44.** Perfect Participle Clauses & Subject Alignment · **45.** Inverted Conditionals (1): `Should` & `Were` · **46.** Inverted Conditionals (2): `Had it not been for` & `But for` · **Subjunctive, Stance & Collocation:** **47.** The Mandative Subjunctive · **48.** Unreal Past & `as if / as though` · **49.** Epistemic Modality & Academic Hedging · **50.** Complex Quantifiers & Determiners · **51.** Dependent Prepositions · **52.** Formal Discourse Connectors & Cohesion |
| **C2** *(12 Units · 144 Exercises)* | **Modal Nuance & Rhetorical Syntax:** **53.** Modal Idioms (`may well`, `might as well`, `can't help but`) · **54.** Characteristic `will/would` & Future-in-the-Past · **55.** Rhetorical Fronting & `Such/So` Inversion · **Cohesion & Academic Register:** **56.** Verbal & Clausal Substitution (`do so`, `if so`) · **57.** Nominal & Verbal Ellipsis · **58.** Nominalisation & Dense Noun Phrases · **59.** High-Register Prepositional Phrases · **Complex Subordination & Synthesis:** **60.** Pied-Piping & Formal Relatives (`whereby`, `the extent to which`) · **61.** Concessive & Restrictive Subordinators (`albeit`, `notwithstanding`, `insofar as`) · **62.** Multi-Affix Morphology & Stem Shifts · **63.** Multi-Shift Sentence Restructuring · **64.** C2 Mastery Mixed Diagnostic |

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
4. Open it from your home screen — all 64 units and assets are precached by the Workbox Service Worker for **100% offline study**.

### 6. Developer & Verification Commands
```bash
npm run dev          # Start Vite development server with hot reload
npm run dev:offline  # Start Vite dev server forcing 100% local offline mode (no login)
npm run test         # Run full Vitest suite (evaluators, pack validator, cloud sync, login, 64-unit curriculum, 17 exams, and 385 lexical entries)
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

- **Original Educational Content:** All application code, grammar explanations, tables, and all 768 workbook exercises were written as original educational material for this open-source project; no copyrighted textbook passages or official past examination papers are reproduced.
- **CEFR & EOI Alignment:** Proficiency levels (`B1`, `B2`, `C1`, `C2`) align with the *Common European Framework of Reference for Languages (CEFR)* developed by the Council of Europe and Spain's *Escuela Oficial de Idiomas (EOI)* curriculum framework (*RD 1041/2017*).
- **Non-Affiliation & Trademarks:** This is an independent open-source project and is **not** affiliated with, endorsed by, sponsored by, or approved by Cambridge University Press & Assessment or the Council of Europe. Any examination or reference names mentioned to describe target proficiency levels (such as *B2 First / FCE*, *C1 Advanced / CAE*, *C2 Proficiency / CPE*, or *Grammar in Use*) are registered trademarks of their respective owners.

---

## License & AI Model Attribution

- **License:** Released under the **[MIT License](LICENSE)**. Anyone is free to download, study with, modify, and redistribute this software provided the copyright and attribution notice is preserved.
- **Author & AI Model:** Created by **Óscar Vinaja ([@OscarVcode](https://github.com/OscarVcode))** using **Google Gemini 4** in **Google Antigravity**.
