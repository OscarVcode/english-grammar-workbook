# English Grammar & Use of English Workbook (B1–C2)

[![License: MIT](https://img.shields.io/badge/License-MIT-1B2A4A.svg)](LICENSE)
[![CEFR Levels](https://img.shields.io/badge/CEFR-B1%20%C2%B7%20B2%20%C2%B7%20C1%20%C2%B7%20C2-B45309.svg)](#syllabus--temario-b1c2)
[![Offline PWA](https://img.shields.io/badge/PWA-100%25%20Offline-059669.svg)](#c%C3%B3mo-descargarla-y-montarla-en-tu-ordenador--local-setup)
[![Built with Google Gemini 4](https://img.shields.io/badge/Built%20with-Google%20Gemini%204%20(Antigravity)-4285F4.svg)](#licencia-y-autor%C3%ADa--license--ai-attribution)

> **Español:** Cuaderno interactivo de gramática inglesa y *Use of English* estilo Cambridge desde el nivel **B1 hasta C2**, diseñado como **PWA 100% local y sin conexión** para ordenador y móvil.
>
> **English:** An open-source, **100% local & offline-first Progressive Web App (PWA)** built as an interactive **English Grammar & Cambridge Use of English Workbook** spanning **CEFR B1 to C2** in full English immersion.

---

## ¿Qué es esta aplicación? / What is this app?

**Español:**
Esta aplicación nace para practicar gramática inglesa de forma seria y directa, sin suscripciones, sin cuentas en la nube, sin publicidad y sin necesidad de internet ni claves de API. Combina fichas de referencia claras (estilo *English / Advanced Grammar in Use*) con ejercicios progresivos tipo *Cambridge FCE / CAE / CPE Use of English*. Todo tu progreso se guarda localmente en tu navegador (`IndexedDB`).

**English:**
This app is a distraction-free grammar workbook designed for independent learners. It pairs structured reference sheets (*Sections A–D*, comparison tables, and common pitfalls) with Cambridge-style workbook drills. Everything runs locally in your browser with zero external APIs, zero accounts, and full offline PWA support.

---

## Características principales / Key Features

- **24 unidades completas · 384 ejercicios (`B1 → C2`)** en inmersión total en inglés.
- **5 formatos reales de Workbook & Cambridge *Use of English*:**
  1. **Gap-Fill (Open & Guided Cloze):** Huecos integrados dentro de la oración.
  2. **Key Word Transformations:** Comprueba que la palabra clave en mayúsculas no haya cambiado, cuenta las palabras según las reglas oficiales de Cambridge (`can't`/`cannot` = 1 palabra; el resto de contracciones = 2) y otorga puntuación parcial `0 / 1 / 2`.
  3. **Word Formation:** Derivación morfológica a partir de la palabra raíz en margen.
  4. **Error Correction (*Right or Wrong?*):** Corrige la parte errónea o marca `OK` si la frase ya es correcta.
  5. **Multiple Choice Nuance:** Matices de gramática, aspecto y registro.
- **Evaluador tolerante pero riguroso:** Normaliza apóstrofes tipográficos del teclado móvil (`’` → `'`), acepta contracciones y formas plenas (`hadn't / had not`), y enlaza cada explicación directamente con la sección de teoría correspondiente (`→ See Section B`).
- **Vista Web y Vista Móvil optimizadas:**
  - **Escritorio:** Diseño editorial a doble página (*Study Sheet* a la izquierda + ejercicios a la derecha), con **Exam Mode** (oculta la teoría) y **Night Study Mode** (modo oscuro).
  - **Móvil:** Selector fijo `Study Sheet | Exercises`, botón flotante **Peek Rules** para consultar la regla sin perder tu avance, navegación inferior adaptada a `safe-area` e inputs sin autocorrector.
- **Herramientas de estudio y privacidad local:**
  - Autoguardado automático de borradores en `IndexedDB` y botón **Erase** (goma de borrar) por bloque o unidad.
  - **Mistake Notebook:** Guarda tus fallos automáticamente y los gradúa tras acertarlos **2 veces seguidas** en repaso.
  - **Quick Mixed Worksheet:** Genera hojas mixtas al instante filtrando por niveles (`B1–C2`) y tipos de ejercicio.
  - **Packs JSON & Backups:** Importa nuevos packs `.json` (incluye plantilla descargable) y exporta/importa copias de seguridad de tu progreso.

---

## Syllabus / Temario (B1–C2)

| Nivel / Level | Unidades / Units |
| :--- | :--- |
| **B1** *(Intermediate)* | **1.** Present Perfect Simple vs Continuous & Past Simple · **2.** Narrative Tenses & Past Habits (`used to` / `would`) · **3.** Future Forms in Context · **4.** Modals of Obligation, Prohibition & Advice · **5.** First & Second Conditionals (`unless`, `in case`, `provided`) · **6.** Defining/Non-Defining Relative Clauses & Core Passive |
| **B2** *(Upper-Intermediate / FCE)* | **7.** Third & Mixed Conditionals + Wishes & Regrets · **8.** Past Modals of Deduction, Speculation & Criticism · **9.** Advanced Passive & Causative Constructions · **10.** Gerunds & Infinitives with Meaning Shifts · **11.** Reported Speech & Reporting Verb Structures · **12.** Contrast, Purpose & Result Linkers + Word Formation |
| **C1** *(Advanced / CAE)* | **13.** Negative & Restrictive Inversion (`Never before`, `Hardly...when`, `Not until`) · **14.** Cleft Sentences & Fronting for Emphasis · **15.** Participle Clauses & Reduced Clauses · **16.** Formal & Inverted Conditionals (`Should you`, `Were they to`, `Had it not been for`) · **17.** Unreal Past, Mandative Subjunctive & Hedging · **18.** Complex Quantifiers, Determiners & Dependent Prepositions |
| **C2** *(Proficiency / CPE)* | **19.** Subtle Modal & Aspectual Nuances (`may well`, `was to have done`, `will/would`) · **20.** Ellipsis, Substitution & Discourse Cohesion · **21.** Nominalisation & High-Register Restructuring (`by virtue of`, `on no account`) · **22.** CPE Multi-Shift Key Word Transformations · **23.** Pied-Piping & Advanced Subordinators (`whereby`, `insofar as`, `albeit`) · **24.** CPE Mastery Mixed Diagnostic |

---

## Cómo descargarla y montarla en tu ordenador / Local Setup

### 1. Requisito previo / Prerequisite
Instala **[Node.js](https://nodejs.org/)** (versión LTS **18 o superior**, compatible con Windows, macOS y Linux).

### 2. Descargar el proyecto / Download
- **Opción A (con Git):**
  ```bash
  git clone https://github.com/OscarVcode/english-grammar-workbook.git
  cd english-grammar-workbook
  ```
- **Opción B (sin Git):** Haz clic en el botón verde **Code → Download ZIP** arriba en GitHub, descomprime la carpeta y abre una terminal dentro de esa carpeta.

### 3. Instalar dependencias / Install dependencies
```bash
npm install
```

### 4. Abrir e instalar como app local (Ordenador — 100% Offline)
```bash
npm run start:local
```
Abre `http://localhost:4173` en Chrome, Edge, Brave o Safari y pulsa **Instalar aplicación / Install App** en la barra de direcciones (en Safari de Mac: *Archivo → Añadir al Dock*). A partir de ese momento funcionará como una app independiente sin conexión.

### 5. Instalar en tu móvil (iPhone / Android) por Wi-Fi local
```bash
npm run start:lan
```
1. La terminal mostrará una dirección de red local (por ejemplo `http://192.168.1.XX:4173`).
2. Abre esa URL desde el navegador de tu móvil (conectado a la misma red Wi-Fi).
3. Pulsa **Compartir → Añadir a pantalla de inicio** (iOS Safari) o **Instalar aplicación** (Android Chrome).
4. Una vez abierta, todas las unidades quedan cacheadas para estudiar **100% offline**.

### Otros comandos útiles / Other scripts
```bash
npm run dev    # Servidor de desarrollo con recarga rápida / Dev server
npm run test   # Ejecuta la batería de tests (evaluador, packs e integridad del temario)
npm run build  # Compila la versión de producción + Service Worker en /dist
```

---

## Licencia y Autoría / License & AI Attribution

- **Licencia:** Distribuido bajo la licencia **[MIT License](LICENSE)** — cualquier persona puede descargar, utilizar, estudiar, modificar y redistribuir libremente esta aplicación conservando el aviso de copyright y atribución.
- **Autoría y modelo de IA:** Creado por **Óscar Vinaja ([@OscarVcode](https://github.com/OscarVcode))** con el modelo **Google Gemini 4** en **Google Antigravity**.

> **English:** Released under the **[MIT License](LICENSE)**. Built by **Óscar Vinaja ([@OscarVcode](https://github.com/OscarVcode))** using **Google Gemini 4** in **Google Antigravity**. Anyone is free to download, run, study with, modify, and share this software under the terms of the MIT License.
