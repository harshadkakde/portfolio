# Harshad Kakde — Cinematic 3D Netflix-Inspired Portfolio

An immersive, Netflix-inspired 3D developer portfolio for **Harshad Kakde** (AIML Engineering Student & Developer in Bhopal, India), built with React 19, TypeScript, Three.js, GSAP, Framer Motion, and Tailwind CSS 4.

Live URL: [https://portfolio-campusmate4.vercel.app/](https://portfolio-campusmate4.vercel.app/)

## Features

- **Cinematic Opening & 5-Profile Gate**: Animated Deep Crimson Burgundy intro transitioning into `"Who's Exploring Harshad's Universe?"` (`Developer`, `AI Explorer`, `Recruiter`, `Curious Visitor`, `My Universe`) with profile-based row and section ordering.
- **3D WebGL Universe**: Three.js particle starfield, geometric neural core, spatial depth tunnel, and mouse/touch-responsive lighting (`src/components/UniverseCanvas.tsx`).
- **Horizontal Streaming Rows & Project Modal**: Curated rows for Featured Projects (`Grievance IQ`, `BIST Campus Connect`, `3D Developer Universe`), AI & ML, Web Development, Skills, Journey, and Certificates, with a full Project Details modal.
- **Digital Achievement Museum**: Interactive category filters and original PDF certificate modal with zoom controls and download links (`public/assets/certificates/`).
- **Resilience & Accessibility**: `ErrorBoundary` fallbacks, 404 route handling, skip-to-content link, `prefers-reduced-motion` support, and keyboard navigation (`Enter`/`Escape`).

## Tech Stack

- **Frontend**: React 19, TypeScript (strict), Vite 6, Tailwind CSS 4
- **3D & Motion**: Three.js, GSAP (`ScrollTrigger`), Framer Motion, Lucide React
- **Typography**: `Bebas Neue` (hero/cinematic titles), `Space Grotesk` (headings/profiles), `Inter` (body/UI)
- **Testing & CI**: Node.js built-in test runner (`node --test`), GitHub Actions (`.github/workflows/ci.yml`)
- **Hosting & Security**: Vercel (`vercel.json` with `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and cache headers)

## Local Development

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run dev
```

## Testing & Verification

```bash
npm run lint     # TypeScript strict typecheck (tsc --noEmit)
npm test         # Unit, privacy, asset integrity & SEO/config regression tests
npm run build    # Production build into dist/
npm run preview  # Preview production build locally
```

## Project Layout

```text
.github/workflows/ci.yml  CI pipeline (lint, test, build)
public/
  assets/                 Portrait and verified certificate PDFs
  robots.txt              Crawler directives
  sitemap.xml             XML sitemap
src/
  components/             Intro, ProfileGate, Nav, ErrorBoundary, Three.js canvas, Modals
  data/                   Centralized portfolio, project, profile & certificate data
  sections/               Hero, StreamingRows, About, Skills, Projects, Journey, Achievements, Contact
  styles/                 Global theme variables and reduced-motion rules
tests/
  portfolio.test.ts       Automated unit & regression test suite
```

## Deployment & Rollback

- **Continuous Deployment**: Pushes to `main` trigger Vercel production builds (`npm run build` -> `dist/`). Pull requests create isolated Vercel preview deployments.
- **Rollback**: In the Vercel dashboard (or via `vercel rollback`), any previous `● Ready` production deployment can be promoted instantly.

## Contact

- Email: [harshadkakde66@gmail.com](mailto:harshadkakde66@gmail.com)
- GitHub: [@harshadkakde](https://github.com/harshadkakde)
- LinkedIn: [Harshad Kakde](https://www.linkedin.com/in/harshad-kakde-446b0b380)
