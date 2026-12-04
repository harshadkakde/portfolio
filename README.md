# Harshad Kakde — GTA San Andreas Developer Portfolio

An interactive, GTA San Andreas-inspired developer portfolio built for **Harshad Kakde** (B.Tech AIML Student & Developer), featuring **Google Sans** typography, a Grove Street HUD, looped background audio (`0:15`–`0:45`), animated skill stats, mission cards, academic timeline, certifications, and direct contact channels.

## Deployment Platform

- **Streamlit Community Cloud Entrypoint:** `streamlit_app.py`
- **GitHub Repository:** https://github.com/harshadkakde/portfolio

## Features

- **GTA San Andreas Main Menu:** Split-screen interface with arrow-key navigation (`↑` / `↓`), `Enter` to select, `ESC` to return, and animated selection highlights.
- **Procedural Retro SFX:** Built-in Web Audio API sound effects with a mute/unmute HUD toggle (zero copyrighted audio files).
- **Player Profile:** Passport-style portrait, career objective, location, and core strengths.
- **Skill Stats:** GSAP-animated GTA-style stat bars across Programming Languages (`C`, `C++`, `Python`), Tools (`Claude`, `MS Office`), Areas of Interest (`AI`, `Web Development`, `Cloud`), and Core Strengths.
- **Missions (Projects):** Interactive mission briefing cards featuring **Grievance IQ — AI Powered Root Cause Intelligence & Repeat Complaint Prevention**.
- **Education Timeline:** Academic progression from Class 10 (CBSE) and Class 12 (MP Board) to B.Tech AIML at Bansal Institute Of Science & Technology, RGPV University, Bhopal.
- **Achievements:** Verified certifications including **CS50 Introduction to Python (Harvard University)** and **Saylor Academy** credentials.
- **Contact:** Direct email, GitHub, LinkedIn, copy-to-clipboard, and dispatch message form.
- **Accessibility & Performance:** Respects `prefers-reduced-motion`, semantic landmarks, responsive mobile navigation, and SEO/Open Graph metadata.

## Tech Stack

- **Streamlit App (Primary Deployment):** Python, Streamlit (`streamlit_app.py`, `.streamlit/config.toml`), Google Sans
- **Frontend Web App:** React 19, TypeScript, Vite, Tailwind CSS v4, GSAP, Framer Motion, Lucide React

## Folder Structure

```text
├── public/
│   ├── images/
│   │   └── harshad-passport.jpg
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── GtaMainMenu.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── SkylineBackground.tsx
│   │   └── TopHud.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── hooks/
│   │   ├── useKeyboardNav.ts
│   │   └── useSoundFX.ts
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── HomeSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Installation

```bash
git clone https://github.com/harshadkakde/portfolio.git
cd portfolio
npm install
```

## Local Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Running with Streamlit

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

### Deploy on Streamlit Community Cloud

1. Go to https://share.streamlit.io/ and sign in with GitHub (`harshadkakde`).
2. Click **Create app** → **Deploy a public app from GitHub**.
3. Select repository **`harshadkakde/portfolio`**, branch **`main`**, and main file path **`streamlit_app.py`**.
4. Click **Deploy**.

## Author

**Harshad Kakde**  
Bhopal, Madhya Pradesh  
- Email: `harshadkakde66@gmail.com`  
- GitHub: [@harshadkakde](https://github.com/harshadkakde)  
- LinkedIn: [Harshad Kakde](https://www.linkedin.com/in/harshad-kakde-446b0b380)
