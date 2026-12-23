# CLAUDE.md

Guidance for Claude when working in this repository.

## Project

Personal portfolio for **Kumar Shanbhag**, frontend developer (React, TypeScript, some Node.js), 6+ years at Turtlemint.

The site has **24 complete themes**, each a different design: own fonts, layout, home composition, project display, nav style, motion and page titles, plus 3 colour palettes. A random theme and palette load on each visit. Visitors can switch from a fixed switcher pill, a Customize panel, quick jump (Ctrl/⌘ K) or the `/themes` gallery.

- **Reference design:** the working prototype at https://claude.ai/artifact/T6Uq6uStc36SWTCrWCv1DL. When porting a theme, match it there first.
- **Spec:** the PRD at https://claude.ai/artifact/UUgx5nWWYpTGoQJESeyayr. The PRD still describes separate pages for About, Experience, Skills and Contact; the single-page structure below replaced that on 2026-11-19, so **this file wins on site structure**. For anything else where the PRD and this file disagree, ask before acting.

## Site structure

The site is **one scrolling page plus a Projects area**. Contact is a pop-up, not a page.

| What | Where | Notes |
| --- | --- | --- |
| Home overview | `/` top, `id="home"` | The active theme's own composition: hero, stats, featured projects, themes notice |
| About | `/#about` section | Same page, below the overview |
| Experience | `/#experience` section | Same page |
| Skills and services | `/#skills` section | Same page |
| Closing call to action | end of `/` | One "Let's work together" band for the whole page |
| Projects | `/projects` page | Separate because it holds the most content; tag filters |
| Project detail | `/projects/[slug]` page | Highlights, stack, previous/next |
| Themes gallery | `/themes` page | Card per theme, palettes, "Use this theme" |
| Contact | pop-up dialog | Opened from the nav, every "Get in touch" button and `/#contact` |
| Message sent (no JS) | `/thanks` page | Only for the no-JavaScript form fallback |

**Navigation rules**

- Nav items: Home, About, Projects, Experience, Skills, Contact.
- On `/`, Home, About, Experience and Skills scroll smoothly to their section (instant when Calm mode is on) and update the URL hash with `history.replaceState`, so scrolling doesn't add a history entry for each section.
- From `/projects` or `/themes`, those items go to `/#<section>` and land on that section after render.
- **Scroll spy:** an `IntersectionObserver` with a band around the middle of the viewport (rootMargin `-45% 0px -50% 0px`) marks the section being read. The matching nav item gets `aria-current="true"` and the sliding nav indicator moves to it.
- Every section gets `scroll-margin-top` equal to the sticky bar's height plus 12 px. Side-rail and non-sticky navs use 16 px.
- Projects keeps `aria-current="page"` on `/projects` and `/projects/[slug]`.
- Contact never navigates. It opens the pop-up and leaves the URL as it was.
- Loading `/#contact` directly renders the page, opens the pop-up, then replaces the hash with the previous one, or `#home` if there was none.
- **Single page content:** the home overview must not repeat text that the About or Skills sections show in full, such as the first story paragraph or the services list. The prototype still repeats them; fix this when porting.
- Section headings are `<h2>` and the page has one `<h1>` (the name). Each section keeps its per-theme title from `titles.ts` and its layout variant.

## Stack

- Next.js (App Router), React, TypeScript (`strict: true`)
- CSS Modules plus one token file per theme. No Tailwind, no runtime CSS-in-JS.
- Framer Motion only for page transitions. Everything else uses CSS transitions and animations.
- One small WebGL shader for animated backdrops, loaded only by themes that use it.
- Resend for email. Templates are plain functions that build escaped HTML (`emails/layout.ts`), because Next.js blocks `react-dom/server` inside server actions; React Email is only the local preview server
- zod for validation, Upstash Redis for rate limiting, Cloudflare Turnstile for bot checks
- Postgres (Neon or Supabase) **only in phase 4** (orders)
- Hosted on Vercel, with Vercel Web Analytics

## Commands

```bash
npm run dev          # local dev server
npm run build        # production build; must pass before any commit
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm run test         # unit tests (Vitest)
npm run test:e2e     # Playwright: every theme × every page, phone + desktop
npm run email        # React Email preview at localhost:3003 (emails/preview/ wraps each template's sent HTML)
```

Run `lint`, `typecheck` and `build` before saying a task is done.

## Repository layout

```
app/
  layout.tsx               # root layout, pre-paint theme script, metadata base
  page.tsx                 # the single page: overview + About + Experience + Skills sections + closing band
  projects/ projects/[slug]/ themes/ thanks/
  order/ order/[id]/       # phase 4, behind a flag
  opengraph-image.tsx      # 1200×630 share image
  projects/[slug]/opengraph-image.tsx
  actions/contact.ts       # server action for the contact form
  sitemap.ts robots.ts icon.png apple-icon.png not-found.tsx
themes/
  registry.ts              # id, name, desc, default nav, palettes, dynamic import
  <id>/
    tokens.module.css      # 3 palettes as [data-palette] blocks, fonts, radius, motion
    Home.tsx               # this theme's home overview composition
    sections.ts            # which About / Experience / Skills layout variant this theme uses
    ProjectList.tsx        # this theme's project display
    titles.ts              # section and page titles in this theme's voice (incl. the contact pop-up title)
    transition.ts          # page-transition style (used between / , /projects, /themes)
components/
  sections/                # About, Experience, Skills, each with its layout variants
  ContactDialog.tsx        # the contact pop-up and its form
  ScrollSpy.tsx            # section tracking for the nav
                           # + nav variants, ThemeSwitcher, CustomizePanel, QuickJump, ProjectCard, Cover mockups
emails/                    # layout.ts, contact-auto-reply.ts, contact-notification.ts (+ order-*.ts later); preview/ for npm run email
content/                   # profile.json, about.json, services.json, experience.json, site.json, projects/*.mdx
lib/                       # email.ts, rate-limit.ts, turnstile.ts, validation.ts, theme.ts
```

## Theme system rules

1. **One folder per theme.** A theme never imports from another theme's folder. Shared parts live in `components/`.
2. **Content is theme-agnostic.** Themes read the same `content/` files. Adding a project must never require a theme change.
3. **Code-split per theme.** Load each theme's components, CSS and fonts with a dynamic import keyed by theme id. Use at most 2 font families per theme via `next/font`, Latin subset.
4. **No flash of the wrong theme.** An inline script in `<head>` picks the theme and palette before first paint and sets `data-theme` and `data-palette` on `<html>`.
5. **Session-only choices.** The visitor's picks last for the session (`sessionStorage`). Never persist them across visits; a random theme on each visit is intended.
6. **Owner controls** live in `content/site.json`: enabled themes, a fixed theme, the orders flag.
7. **The switcher pill is outside every theme.** It has fixed neutral styling and the same position everywhere. Do not restyle it per theme.
8. **The home page always shows the themes notice** ("This portfolio comes in 24 themes…") linking to `/themes`.
9. **Colour tokens only.** Inside a theme, use `var(--bg)`, `--fg`, `--muted`, `--accent`, `--accent2`, `--line`, `--card`, `--solid`, `--on`. No hard-coded colours outside `tokens.module.css`.
10. **Picking a theme goes home.** Any theme pick (switcher, Customize, quick jump, `/themes`, shuffle) navigates to `/`; palette, nav and motion changes keep the visitor where they are. One place: `setLook` in `LookProvider.tsx`.
11. **The current theme is always named:** the nav's "Theme: <name>" button (opens Customize; on phones the switcher pill shows the name), a "Current" badge in Customize, and "Current theme" in quick jump.

The 24 theme ids: `studio console blueprint bento nature scifi fantasy ocean gallery arcade news cyber comic vinyl space origami zen metro desktop departure scrapbook synth chalk cards`.

## Motion and performance

- Animate only `transform` and `opacity`. Never animate layout properties.
- Use one easing curve across the site: `cubic-bezier(.16,1,.3,1)`.
- Respect `prefers-reduced-motion`: start in Calm mode, which means no backdrop animation, no page transitions, no letter animation and no smooth scrolling.
- Page transitions run only between real routes (`/`, `/projects`, `/projects/[slug]`, `/themes`). Moving between sections on `/` is a scroll, never a transition.
- Navigation never leaves the screen (Kumar, 2026-12-08): top bars are sticky, side rails are fixed, the floating dock never hides, and on phones the dock wraps onto two rows rather than scrolling sideways. Keep `.site` at `overflow-x:clip`: `hidden` makes it a scroll container and silently breaks every sticky bar.
- Pause the WebGL backdrop when the tab is hidden or Calm is on. Cap it at 30 fps on mobile.
- Budgets:
  - Home page JS under 155 KB gzipped (1 KB = 1,024 bytes), excluding the active theme's chunk. Raised from 150 KB on 2026-12-07: React and Next.js take about 132 KB, and the 24 themes' metadata pushed the total to about 152 KB.
  - LCP under 2.5 s on mobile
  - Lighthouse performance score of 90 or higher

## Accessibility

- WCAG 2.2 AA contrast for body text in all 72 palettes. A unit test checks every palette.
- Keyboard:
  - Visible focus and a skip link.
  - Escape closes menus and panels, and focus returns to the button that opened them.
- Decorative layers (backdrops, mockups, falling leaves) get `aria-hidden="true"`.
- Headings split for letter animation keep their full text as the accessible name.
- Form errors are announced (`aria-live`) and tied to fields with `aria-describedby`.
- **Contact pop-up:**
  - `role="dialog"`, `aria-modal="true"`, labelled by its title
  - Focus moves to the Name field on open and stays trapped inside the dialog
  - Escape or a click on the backdrop closes it, and focus returns to the control that opened it
  - The page behind is `inert`; the theme switcher pill and back-to-top button are hidden while it is open
- Sections are `<section aria-labelledby>` landmarks; the skip link goes to the first section.

## Contact form and email

The form lives in the contact pop-up (`ContactDialog.tsx`). The title comes from the theme's `titles.ts` ("Send a raven", "Insert coin"…); the fields and behaviour are the same in every theme.

Fields: Name, Email, Topic (Job opportunity, Freelance project, Collaboration, Just saying hello), Message, a hidden honeypot and Turnstile. Contact links with Copy buttons sit under the form once Kumar provides them.

Flow: validate → honeypot → Turnstile → rate limit (3 per IP per 10 min) → send notification to Kumar → send auto-reply → confirm.

- On success, replace the form inside the pop-up with a confirmation; the pop-up stays open until the visitor closes it.
- The prototype's form cannot send and says so on submit. Remove that message once the server action is wired up; never show "sent" unless the send succeeded.

- Validate on the client for feedback and **always again on the server** with zod.
- Field limits:
  - Name: 2–80 characters
  - Message: 20–2000 characters
  - Topic: one of a fixed list
- **Never put the visitor's message in the auto-reply**, so the form can't be used to send arbitrary text to strangers.
- The notification to Kumar sets `Reply-To` to the visitor's address.
- Send from `hello@<domain>` on a domain verified in Resend (SPF, DKIM, DMARC).
- Every template has an HTML and a plain-text version, uses system fonts only, and is 600 px wide with neutral colours.
- If sending fails, show the fallback message with Kumar's email address and log the error. Never show a raw error to the visitor.
- Without JavaScript, the Contact nav item links to the form rendered inline at the end of `/` (inside `<noscript>`), which posts to the server action and redirects to `/thanks`.

## Meta tags and share previews

- Every route (`/`, `/projects`, `/projects/[slug]`, `/themes`, `/thanks`) exports `generateMetadata` with a title, a description (under 160 characters), canonical, Open Graph and `twitter:card = summary_large_image`. Sections on `/` share the home page's metadata; the canonical URL never includes a hash.
- Set `metadataBase` in the root layout. Share image URLs must be absolute, because LinkedIn and WhatsApp ignore relative ones.
- Share images are 1200×630 and generated with `ImageResponse` in `opengraph-image.tsx`:
  - The site-wide image shows name, headline, "24 themes, one portfolio" and the theme swatches.
  - Each project page gets its own image.
- Add JSON-LD `Person` schema on the home page.

## Security

- API keys only in environment variables (see `.env.example`). Never read them in client components, never log them, never commit them.
- All email sending happens server-side, in server actions or route handlers.
- Escape every user value in email templates. Never render user input as HTML.
- No tracking scripts and no cookies beyond what Turnstile needs.

Environment variables: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`; `DATABASE_URL` in phase 4 only. The site's own address is the `SITE_URL` constant in `lib/content.ts`, not an environment variable.

## Content and writing

- Content changes go only in `content/`. Never hard-code profile text in components.
- **Content comes from Kumar's résumé** (2026-12-07): profile, story, skills, experience and the projects (Saplo added at his request on 2026-12-17, from its own repo and live site). Do not invent metrics, clients, dates, links or results beyond what he provides; project `year` and `link` stay empty until he gives them. Projects show only real screenshots (`image` + `frame` in the front matter, taken from each project's own artifacts); a project without one shows no picture, never a drawn placeholder.
- Kumar's public contact links are in `content/profile.json` (email, LinkedIn, GitHub). Never put his phone number on the site.
- UI copy: short, plain, active voice. Buttons say what happens ("Send message", "View project"). Errors say what went wrong and how to fix it.

## Testing

- **Unit tests (Vitest):**
  - Validation schemas
  - Rate-limit logic
  - Theme registry (every theme has 3 palettes, titles and a Home)
  - Palette contrast
- **Playwright:**
  - Load `/`, `/projects`, one `/projects/[slug]` and `/themes` in every theme at 390 px and 1440 px.
  - Assert no console errors and no horizontal scroll (`scrollWidth <= innerWidth`).
  - Single page: each nav item scrolls its section under the bar, and the scroll spy marks the right item when that section is mid-screen.
  - Arriving from `/projects` at `/#experience` lands on Experience.
  - Contact pop-up: opens from the nav and a "Get in touch" button, focus lands on Name, empty submit shows three errors, Escape closes and focus returns, `/#contact` opens it on load.
  - Take a screenshot per theme for review.
- **Email:** render each template in tests and snapshot both the HTML and the plain text.

## Phases

**Launch with all 24 themes** (Kumar, 2026-12-04). The public launch waits for phase 3; a private preview deploy before that is fine.

1. **Foundation:**
   - App, content files, theme engine and shared components
   - The single page with its sections and scroll spy, `/projects`, `/projects/[slug]`, `/themes`, the contact pop-up (UI only)
   - Themes `studio console blueprint bento nature scifi`
   - Meta tags and share images
   - Deploy
2. **Contact and email:** wire the pop-up form to the server action, Turnstile, rate limit, Resend setup, templates, the no-JS fallback and `/thanks`.
3. **Remaining 18 themes:** in batches of 6, each checked against the prototype.
4. **Orders:**
   - Database, order form and status page
   - Five order emails
   - Signed Accept/Decline links for Kumar and an `/admin/orders` page
   - Behind `site.json` → `ordersEnabled`. Do not start until Kumar defines the offer.

## Working style

- Make small, focused changes and keep unrelated code as it is.
- When porting a theme, port its home overview, section variants, project list, titles and transition together, then run the Playwright suite for that theme.
- Ask before:
  - Adding a dependency
  - Changing the stack, the theme registry shape or the email flow
  - Anything that sends real email outside the local preview
- Commit messages: imperative and scoped, e.g. `theme(ocean): add depth-gauge nav`.
