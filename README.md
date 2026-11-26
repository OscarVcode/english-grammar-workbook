# English Grammar & Use of English Workbook (B1–C2)

[![License: MIT](https://img.shields.io/badge/License-MIT-1B2A4A.svg)](LICENSE)
[![CEFR Levels](https://img.shields.io/badge/CEFR-B1%20%C2%B7%20B2%20%C2%B7%20C1%20%C2%B7%20C2-B45309.svg)](#syllabus--temario-b1c2)
[![Web & Mobile PWA](https://img.shields.io/badge/Web%20%26%20Mobile-100%25%20Offline%20PWA-059669.svg)](#vista-web-vs-vista-m%C3%B3vil--web--mobile-experience)
[![Built with Google Gemini 4](https://img.shields.io/badge/Built%20with-Google%20Gemini%204%20(Antigravity)-4285F4.svg)](#licencia-y-autor%C3%ADa--license--ai-attribution)

> **Español:** Cuaderno interactivo de gramática inglesa y *Use of English* estilo Cambridge desde el nivel **B1 hasta C2**, diseñado como **PWA instalable 100% local y sin conexión** con experiencia adaptada tanto para **Web/Escritorio** como para **Móvil (iOS y Android)**.
>
> **English:** An open-source, **100% local & offline-first Progressive Web App (PWA)** built as an interactive **English Grammar & Cambridge Use of English Workbook** spanning **CEFR B1 to C2** in full English immersion across **Desktop Web** and **Mobile**.

---

## ¿Qué es esta aplicación? / What is this app?

**Español:**
Esta aplicación nace para practicar gramática inglesa de forma seria y directa, sin suscripciones, sin cuentas en la nube, sin publicidad y sin necesidad de internet ni claves de API. Combina fichas de referencia claras (estilo *English / Advanced Grammar in Use*) con ejercicios progresivos tipo *Cambridge FCE / CAE / CPE Use of English*. Todo tu progreso se guarda localmente en tu dispositivo (`IndexedDB`).

**English:**
This app is a distraction-free grammar workbook designed for independent learners. It pairs structured reference sheets (*Sections A–D*, comparison tables, and common pitfalls) with Cambridge-style workbook drills. Everything runs locally in your browser with zero external APIs, zero accounts, and full offline PWA support.

---

## Vista Web vs. Vista Móvil / Web & Mobile Experience

La aplicación está diseñada con dos disposiciones nativas según el tamaño de pantalla y puede instalarse localmente tanto en ordenador como en teléfono móvil (iPhone / Android):

| Aspecto / Feature | Vista Web / Desktop (`>= 1024px`) | Vista Móvil / Mobile (`< 1024px` — iOS & Android) |
| :--- | :--- | :--- |
| **Distribución / Layout** | **Cuaderno abierto a doble página:** *Study Sheet* fija a la izquierda + hoja de ejercicios a la derecha. | **Selector fijo superior (`Study Sheet \| Exercises`)** con contador de progreso en vivo. |
| **Consulta rápida de reglas** | Lectura simultánea en la página izquierda y salto directo con `→ See Section X`. | **Botón flotante `Peek Rules`:** abre un cajón inferior deslizable con la teoría sin perder tu posición ni tus respuestas; al pulsar `→ See Section X` salta directo a la regla. |
| **Modo Examen / Focus** | **Exam Mode:** oculta la ficha de teoría con un clic para ponerte a prueba sin ayudas. | Flujo enfocado por pestaña para aprovechar todo el ancho de pantalla. |
| **Navegación** | Barra lateral fija con progreso global, accesos a *Syllabus*, *Quick Worksheet*, *Mistake Notebook* (con contador de fallos activos) y *Packs & Install*. | **Barra inferior fija** ergonómica para el pulgar con soporte `safe-area-inset-bottom` para uso a pantalla completa tras *Añadir a pantalla de inicio*. |
| **Escritura / Teclado** | Corrección rápida con la tecla `Enter` en cualquier hueco o transformación. | Inputs configurados con **`autocorrect="off"`, `autocapitalize="off"` y `spellcheck="false"`** + normalización automática de apóstrofes tipográficos (`’` → `'`). |
| **Instalación 100% Offline** | Instalable en 1 clic como app de escritorio independiente (Chrome, Edge, Brave, Safari *Añadir al Dock*). | Instalable por Wi-Fi local (`npm run start:lan`) mediante *Añadir a pantalla de inicio* (iOS) o *Instalar aplicación* (Android). |

---

## Funcionalidades Completas del Workbook / Complete Workbook Features

### 1. Motor de 5 formatos reales de Workbook & Cambridge *Use of English*
- **Gap-Fill (Open & Guided Cloze):** Huecos integrados dentro de la oración con indicación opcional entre paréntesis (p. ej. `(not / see)`).
- **Key Word Transformations (estilo Cambridge B2–C2):**
  - Valida que la **palabra clave en mayúsculas** aparezca exactamente sin modificar.
  - Muestra un **contador de palabras en vivo** según las reglas oficiales de Cambridge (`can't` / `cannot` = 1 palabra; el resto de contracciones con apóstrofe como `don't`, `hadn't`, `I've` = 2 palabras; palabras con guion = 1 palabra).
  - Concede **puntuación parcial `0 / 1 / 2` puntos** cuando aciertas una de las dos mitades de la transformación.
- **Word Formation:** Derivación morfológica a partir de la palabra raíz destacada en el margen (`MAINTAIN` → `maintenance`).
- **Error Correction (*Right or Wrong?*):** Botón rápido **`Correct (OK)`** si la frase es impecable, o caja de texto para escribir la corrección (acepta tanto el fragmento corregido como la frase completa).
- **Multiple Choice Nuance:** Elección entre 4 opciones con matices finos de gramática, aspecto verbal y registro.

### 2. Corrección inteligente y explicaciones enlazadas
- Acepta automáticamente contracciones y formas plenas (`hadn't / had not`), variantes opcionales y normaliza mayúsculas/puntuación según el ejercicio.
- Cada respuesta corregida incluye la solución aceptada, una explicación gramatical clara en inglés y un botón **`See Section A/B/C`** que resalta la regla exacta en la ficha de estudio.

### 3. Persistencia local, borrado tipo goma y herramientas de repaso
- **Autoguardado en `IndexedDB`:** Tus borradores se guardan al instante mientras escribes (con respaldo automático en `localStorage`).
- **Botón `Erase` (Goma de borrar):** Borra un bloque concreto (`Erase`) o toda una unidad (`Erase Whole Unit`) para repetir ejercicios desde cero conservando tu mejor puntuación histórica.
- **Mistake Notebook (Cuaderno de Errores):** Cada fallo queda registrado con tu última respuesta errónea y el número de fallos; al practicarlo de nuevo, un ítem se gradúa como **Mastered** cuando lo aciertas **2 veces seguidas**.
- **Quick Mixed Worksheet:** Generador instantáneo de hojas mixtas (`10`, `15` o `20` preguntas) filtrando por niveles (`B1–C2`) y tipos de ejercicio.
- **Paper Light Mode & Night Study Mode:** Tema claro tipo papel editorial (`#FAF8F5`) y modo oscuro nocturno conmutables en cualquier pantalla.
- **Packs JSON y Copias de Seguridad Portables:**
  - Descarga la plantilla `sample-workbook-pack.json` e importa nuevos packs `.json` validados automáticamente.
  - Exporta e importa tu progreso completo en `.json` para mover tus avances y packs entre el ordenador y el móvil sin usar servidores externos.

---

## Syllabus / Temario (24 Unidades · 384 Ejercicios · B1–C2)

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
