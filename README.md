# Harshad Kakde — GTA San Andreas Developer Portfolio

An interactive, GTA San Andreas-inspired developer portfolio built for **Harshad Kakde** (B.Tech AIML Student & Developer), featuring a classic Grove Street HUD, keyboard-accessible game menu, animated skill stats, mission cards, academic timeline, certifications, and direct contact channels.

## Live Demo

- **Live Website:** _Pending Vercel deployment_
- **GitHub Repository:** https://github.com/harshadkakde/harshad-kakde-portfolio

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

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4
- **Animations:** GSAP, Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel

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
git clone https://github.com/harshadkakde/harshad-kakde-portfolio.git
cd harshad-kakde-portfolio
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

## Deployment (Vercel)

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

Push to `main` to trigger automatic Vercel production deployments.

## Author

**Harshad Kakde**  
Bhopal, Madhya Pradesh  
- Email: `harshadkakde66@gmail.com`  
- GitHub: [@harshadkakde](https://github.com/harshadkakde)  
- LinkedIn: [Harshad Kakde](https://www.linkedin.com/in/harshad-kakde-446b0b380)
