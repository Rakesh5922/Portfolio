# Vallepu Rakesh — Personal Developer Portfolio

A modern, responsive developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. Designed with a dark-first Linear/Vercel aesthetic, seamless light/dark theme toggle, and clean data-driven configuration.

---

## Features

- **Dark-First Aesthetic & Theme Toggle**: Defaults to obsidian dark mode with a persistent light/dark toggle (`ThemeProvider`).
- **Centralized Data Configuration**: Easily update personal info, skills, projects, and education in `src/data/`:
  - `src/data/profile.ts`
  - `src/data/skills.ts`
  - `src/data/projects.ts`
  - `src/data/education.ts`
- **Interactive Project Showcase**: Category filtering (`All`, `AI & ML`, `Data Analytics`, `Web`), verified project highlights, and clean URL placeholders until repository/live links are added.
- **Configurable Resume Support**: Place your PDF at `public/resume.pdf` (or update `resumePdfPath` in `src/data/profile.ts`) to enable instant download and inline PDF preview.
- **Functional Contact API**: Server-side Next.js Route Handler (`src/app/api/contact/route.ts`) with validation and [Resend](https://resend.com) integration—never displays a fake success message if unconfigured.
- **SEO & Performance**: Open Graph metadata, SVG favicon (`src/app/icon.svg`), `robots.ts`, `sitemap.ts`, and `next/image` optimization.

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (for the contact form & canonical URL):
   ```bash
   cp .env.example .env.local
   ```
   Fill in `RESEND_API_KEY` from [resend.com](https://resend.com) if you want live email delivery from the contact form.

3. **Add your Resume PDF & Profile Photo (optional)**:
   - Place your resume PDF at `public/resume.pdf`.
   - Place a headshot at `public/images/profile.jpg` and set `avatarImage: "/images/profile.jpg"` in `src/data/profile.ts`.

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Create production build
- `npm run start` — Serve production build locally
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking

---

## Deploying to Vercel

1. Push this repository to GitHub (`github.com/Rakesh5922/...`).
2. Import the project in [Vercel](https://vercel.com/new).
3. Add environment variables in **Project Settings → Environment Variables**:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (e.g. `rakeshvallepu599@gmail.com`)
   - `CONTACT_FROM_EMAIL` (e.g. `Portfolio Contact <onboarding@resend.dev>`)
   - `NEXT_PUBLIC_SITE_URL` (your deployed Vercel URL)
4. Click **Deploy**. Vercel automatically detects Next.js and builds the App Router application.
