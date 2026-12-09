# Kumar Shanbhag — Portfolio

A personal portfolio in **24 complete designs**. Each visit loads a random theme and colour palette. Visitors can switch with the pill at the bottom left, the Customize panel, quick jump (Ctrl/⌘ K) or the `/themes` gallery. Picking a theme always takes you to the home page.

Built with Next.js (App Router), React and TypeScript, using CSS Modules with one folder per theme.

## Run it locally

You need **Node.js 20.9 or newer** (developed on Node 22) and npm.

1. **Get the code**

   ```bash
   git clone https://github.com/Kumarshanbhag/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies** (first time, and after `package-lock.json` changes). `npm ci` installs the exact versions in the lockfile.

   ```bash
   npm ci
   ```

3. **Optional: add keys.** Nothing is needed to run locally: when the contact form is sent, both emails print in the terminal instead. To try real sending, copy the example file and fill in the keys (see [Environment variables](#environment-variables)).

   ```bash
   cp .env.example .env.local
   ```

4. **Start the site**, then open http://localhost:3000. It reloads as you edit; content changes in `content/` show on refresh.

   ```bash
   npm run dev
   ```

   A theme stays the same for a browser tab. Open a new tab, or use the switcher, to see another.

5. **Check your changes** before committing:

   ```bash
   npm run lint && npm run typecheck && npm run test && npm run build
   ```

6. **Run the browser tests** (optional, about 2 minutes). The first time, download the test browser:

   ```bash
   npx playwright install chromium   # first time only
   npm run build                     # the tests run against the production build
   npm run test:e2e
   ```

7. **Preview the emails** (optional) at http://localhost:3003:

   ```bash
   npm run email
   ```

### Production build

```bash
npm run build
npm run start   # http://localhost:3000
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server at http://localhost:3000 |
| `npm run build` | Production build; must pass before every commit |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output files |
| `npm run test` | Unit tests (Vitest): validation, rate limit, theme registry, contrast of all 72 palettes, email templates |
| `npm run test:e2e` | Playwright: every theme × every page at 390 px and 1440 px. Run `npm run build` first |
| `npm run email` | Email preview at http://localhost:3003 |

## Change the content

All text lives in `content/`. Edit a file and refresh; no theme code changes.

| File | What it holds |
| --- | --- |
| `content/profile.json` | Name, headline (also the search description, keep it under 160 characters), "I build…" phrases, stats, contact links |
| `content/about.json` | Story paragraphs, quick facts, "How I work" cards, interests |
| `content/experience.json` | Jobs; the first one also sets the job line in the hero |
| `content/services.json` | Services and skill groups |
| `content/projects/*.mdx` | One file per project; the file name is its address (`rahasya.mdx` → `/projects/rahasya`) |
| `content/site.json` | Enabled themes, an optional fixed theme, the orders flag |

A project file looks like this. Empty fields are hidden on the site.

```md
---
title: "Rahasya"
kind: "Zero-knowledge password manager for Android"
summary: "A password vault where all encryption happens on the phone."
tags: ["React Native", "TypeScript", "Expo"]
role: ""
year: ""
link: ""
image: "/projects/rahasya-home.png"   # optional screenshot in public/; without one the project shows no picture
frame: "phone"                   # phone or browser (the default): how the screenshot is framed
order: 7
---

- Each bullet is a highlight on the project page
```

A project without `image` shows no picture anywhere; only real screenshots are shown. A mistake in a project's front matter, or an `image` file missing from `public/`, stops the build with the file name in the error.

## Environment variables

Copy `.env.example` to `.env.local` to try real sending locally. In production, set these in Vercel.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical links and absolute share-image URLs |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` | Sending email from a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Where contact-form messages go |
| `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile bot check |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Rate limit: 3 messages per IP per 10 minutes |

Without them in production, the form tells visitors their message wasn't sent; it never claims a send that failed.

## Project layout

```
app/          routes: /, /projects, /projects/[slug], /themes, /thanks; share images; the contact server action
themes/       registry.ts + one folder per theme (tokens, styles, Home, ProjectList, titles, transition)
components/   shared parts: shell, nav, switcher, Customize, quick jump, contact pop-up, page sections
content/      all text and projects
emails/       email templates (plain HTML functions) and their previews
lib/          content loading, validation, email, rate limit, Turnstile, theme pick
tests/        unit (Vitest) and end-to-end (Playwright) tests
```

`CLAUDE.md` holds the full rules: site structure, theme system, accessibility, performance budgets and security.
