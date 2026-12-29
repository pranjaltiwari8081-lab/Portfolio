# Pranjal Tiwari — AI/ML Engineer Portfolio

**Live Portfolio:** [https://portfolio-scxc.vercel.app/](https://portfolio-scxc.vercel.app/)

Modern, responsive, and interactive portfolio website for **Pranjal Tiwari** (`AI/ML Engineer | Machine Learning | Generative AI`), aligned with his resume and built with **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Vite**.

---

## Highlights & Features

- **Resume-Aligned Content (Verified)**:
  - **Hero & Portrait**: Framed portrait (`/pranjal-profile.jpg`), role title, rotating specialization strip, continuous tech-stack marquee, social links, and instant resume modal trigger.
  - **Experience**: `AI/ML Engineer` at **BRLCoe** (`2024 – Present`).
  - **5 Featured Projects**:
    1. **ANNSEVA – Smart Ration Distribution Platform** (`Live App`, React, Node.js, Express, MongoDB, UPPDS API)
    2. **Agricultural Price Prediction System** (`2025–2026`, 49,999 records, 48 crops, 37 states, XGBoost, FastAPI)
    3. **Fruit Classification Using Deep Learning** (`2025–2026`, 7 fruit categories, 3 quality classes, TensorFlow, Keras, CNN, OpenCV)
    4. **AI Chatbot** (`2024`, Python, Gemini API, FastAPI, REST APIs)
    5. **Loan Prediction System** (`Live App`, Python, Scikit-Learn, Pandas, NumPy, SQL)
  - **7 Exact Technical Skill Categories**: Programming, Machine Learning, Deep Learning, Generative AI (`LLMs`, `RAG`, `Prompt Engineering`, `Transformer Architecture`, `Embeddings`, `Gemini API`), Data Analysis (including `Power BI`), Backend & Tools, and Core CS.
  - **Education**: B.Tech in CSE, Ajay Kumar Garg Engineering College, Ghaziabad (`2024 – 2028`, `SGPA: 8.5`).
  - **Achievements**: `350+` LeetCode problems solved & internal **SIH 2026** selection (`Problem Statement 33`).
- **Interactive UI & Dynamic Effects**:
  - **Command Palette (`Ctrl+K` / `⌘K`)** to jump to any section, open projects, copy email/phone, or launch the resume.
  - **Neural Skill Constellation Graph** with smooth 60fps draggable physics and live telemetry inspector.
  - **AI Model Playground** (clearly marked *Simulated Frontend Demo*) for Agri Price XGBoost, Fruit CNN, Loan Risk, and Gemini AI Chatbot with quick-prompt chips.
  - **Interactive Resume Modal** with print stylesheet support and one-click `.txt` download.
  - **Floating RAG AI Helper Agent** (bottom-right icon) with:
    - **Trilingual support**: **English**, **हिन्दी (Hindi)**, and **अवधी (UP Awadhi)**.
    - **Write & Speak modes**: Typed chat + Web Speech API microphone input (`SpeechRecognition`) and spoken replies (`speechSynthesis` with `hi-IN` / `en-IN` voices).
    - **Agent Actions**: Navigates to sections, opens Resume modal, launches ANNSEVA / GitHub / LinkedIn / LeetCode, copies email, or opens Gmail.
    - **Custom Chatbot Link Connector**: Paste your FastAPI/Gemini chatbot link in the helper's gear icon (saved in `localStorage`) or set `VITE_CHATBOT_API_URL` on Vercel. Falls back cleanly to the built-in trilingual RAG engine if offline.
  - **3D Tilt Glow Cards**, **Scroll Progress Bar**, **Animated Stat Counters**, **Ambient Theme Controls** (bottom-left dock, never overlaps notifications or helper), and full **reduced-motion** support.
- **Screen-Friendly & Accessible**:
  - Responsive layout tailored for mobile phones, tablets, laptops, and large monitors.
  - Touch-friendly CTAs (`min-h-[46px]`), crisp glassmorphism contrast, and softened background canvas opacity (`opacity-55`) for effortless reading.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6
- **Styling**: Tailwind CSS 3, custom glassmorphism & responsive utilities
- **Motion & Icons**: Framer Motion, Lucide React, Canvas Confetti
- **Deployment**: Vercel (`vercel.json` preconfigured)

---

## Project Structure

```text
Protfolio/
├── public/
│   └── pranjal-profile.jpg      # Cropped portrait photo (watermark-free)
├── src/
│   ├── components/
│   │   ├── canvas/              # NatureCanvasBackground & SkillsConstellationGraph
│   │   ├── layout/              # Navbar (with scroll progress + avatar) & Footer
│   │   ├── sections/            # Hero, About, Skills, AI Playground, Projects,
│   │   │                        # Experience, Education, Achievements, GitHub,
│   │   │                        # Contact, ProjectModal & ResumeModal
│   │   └── ui/                  # AnimatedCounter, CommandPalette, CustomCursor,
│   │                            # GlowCard, Icons & Toast
│   ├── data/
│   │   └── portfolioData.ts     # Single source of truth aligned with resume
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                  # Vercel Vite SPA config & cache headers
└── vite.config.ts
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:3000)
npm run dev

# 3. Type-check & build production bundle
npx tsc --noEmit && npm run build

# 4. Preview production build locally
npm run preview
```

> **Windows PowerShell tip:** If `npm` or `npx` is blocked by script execution policy, use `npm.cmd` and `npx.cmd`.

---

## Live Gemini AI Agent Setup (Copy & Paste Key)

A `.env` file and `.gitignore` are already created for you (so your API key is never committed to GitHub).

### Local Development
1. Open [`.env`](./.env) and paste your Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey):
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
2. Restart the dev server (`npm run dev`). The bottom-right **Ask Pranjal AI** agent badge switches to **`GEMINI LIVE`** and speaks in **first person as Pranjal Tiwari** in **English, हिन्दी, and अवधी (UP)**.

### Production on Vercel (Secure Server-Side Key)
This project includes a ready-to-use serverless proxy at [`api/chat.ts`](./api/chat.ts).
1. In **Vercel Dashboard → Project Settings → Environment Variables**, add:
   - Key: `GEMINI_API_KEY`
   - Value: your Gemini API key
2. Deploy with `vercel --prod`. Your key stays **100% hidden on the server** — never exposed to browsers!

---

## Deploy to Vercel (CLI Commands)

This project includes a ready-to-use [`vercel.json`](./vercel.json). Deploy straight from your terminal:

```bash
# 1. Install Vercel CLI globally (one-time)
npm install -g vercel

# 2. Log in to your Vercel account
vercel login

# 3. Deploy a preview build (accept defaults when prompted)
vercel

# 4. Deploy to production
vercel --prod
```

*(Alternatively, run `npx vercel --prod` without installing globally, or push to GitHub and import the repository in the [Vercel Dashboard](https://vercel.com/new) — Vercel auto-detects Vite and builds `dist/` automatically.)*

---

## Contact

- **Name**: Pranjal Tiwari
- **Location**: Ghaziabad, Uttar Pradesh
- **Email**: [pranjal2410217@akgec.ac.in](mailto:pranjal2410217@akgec.ac.in)
- **Phone**: +91 8081918618
- **GitHub**: [github.com/pranjaltiwari8081-lab](https://github.com/pranjaltiwari8081-lab)
- **LinkedIn**: [linkedin.com/in/pranjal-tiwari-375701382](https://linkedin.com/in/pranjal-tiwari-375701382)
- **LeetCode**: [leetcode.com/u/PranjalTiwari8081](https://leetcode.com/u/PranjalTiwari8081)
