# Upgrade Resources — Website

A simple, fast site for Upgrade Resources built with Next.js (App Router) and Tailwind CSS.

## Quick start (local)
```bash
npm install
npm run dev
```

## Deploy to Vercel (recommended)
1) Create a free account at vercel.com (if you don't have one)
2) In Vercel, click **New Project** → **Import** your GitHub repo (or use **Deploy** from the Vercel CLI)
3) Push this project to GitHub, then connect the repo in Vercel
4) Accept defaults and click **Deploy**

## Brand settings
- Primary color: `#0B3D91` (deep blue)
- Accent: `#6E83B7`
- Dark: `#0E1A2B`
Update in `tailwind.config.js` if needed.

## Content to update
- Company contact info and Calendly in `app/page.tsx`
- Logo at `public/logo.png`

## Notes
- The Jobs section embeds your live Skima.ai job board.
- The contact form is currently static; wire it to your CRM or email service when ready.

## One‑Click Import (Vercel)
After you push this repo to GitHub, you can import in one click:
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<YOUR_GITHUB_REPO_URL>)

### No command line needed (GUI-only)
1. Go to GitHub → **New Repository** → create `upgrade-resources` (public or private).
2. Click **Add file → Upload files**, drag-and-drop all project files, **Commit**.
3. Go to Vercel → **New Project** → **Import Git Repository** → pick your repo → **Deploy**.
