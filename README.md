# Green City Arts & Sports Club

The official website for **Green City Arts & Sports Club** — a small village community club from Kannannumon, Perunad, Ranny, Pathanamthitta, Kerala. Celebrating culture, sports, friendship and community service.

A modern, fully responsive, static marketing site with a Kerala-village feel: lots of whitespace, rounded corners, soft shadows and gentle motion.

## Tech stack

- **React 19** + **TypeScript**
- **Vite 5** (build & dev server)
- **Tailwind CSS 3** (utility-first styling + design tokens)
- **React Router DOM 6** (routing + lazy-loaded pages)
- **Framer Motion** (subtle, reduced-motion-aware animations)
- **Lucide React** (icons)

No backend — everything is static and ships as plain files.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build locally
```

## Routes

| Path          | Page            |
| ------------- | --------------- |
| `/`           | Home (all sections) |
| `/about`      | About           |
| `/activities` | Activities      |
| `/onam`       | Onam Celebration|
| `/vision`     | Future Vision   |
| `/gallery`    | Gallery         |
| `/contact`    | Contact         |
| `*`           | 404 Not Found   |

## Project structure

```
src/
├── components/
│   ├── Layout/        # app shell (skip link, navbar, animated outlet, footer)
│   ├── Navbar/        # sticky responsive nav + mobile menu
│   ├── Footer/
│   ├── Hero/
│   ├── About/
│   ├── Activities/
│   ├── Onam/          # day-timeline of the Onam celebration
│   ├── FutureVision/  # "dream project" + SVG village illustration
│   ├── Gallery/       # masonry grid + accessible lightbox
│   ├── Contact/       # contact methods + Google Maps embed
│   └── ui/            # reusable primitives (Button, Card, Section, Logo, …)
├── pages/             # one folder per route (lazy-loaded)
├── data/              # all site content (club info, activities, gallery, …)
├── hooks/             # useSeo, useScrollToTop, useScrollLock
├── types/             # shared TypeScript types
├── utils/             # cn() classname helper, Framer Motion variants
└── styles/            # Tailwind entry + base layer
```

## Design tokens

Defined in `tailwind.config.js`:

- **Primary green** `#16A34A` (`primary.*` scale)
- **Kerala gold** `#D4A017` (`gold`)
- **Cream** `#FDFBF5`, **soft gray** `#F5F5F5`
- Fonts: **Poppins** (display) + **Inter** (body), loaded in `index.html`

## Editing content

All copy and data live in `src/data/` — no need to touch components to update text:

- `club.ts` — name, tagline, address, phone/WhatsApp/email, social links, Google Maps embed
- `activities.ts`, `onam.ts`, `vision.ts`, `about.ts`, `gallery.ts`, `navigation.ts`, `contact.ts`

> **Phone, email & social links** in `club.ts` are placeholders — replace them with the club's real details before going live.

## Logo

The official club logo lives at `public/images/logo.jpg` and is rendered everywhere through `src/components/ui/Logo.tsx`. To change it, replace that file (keep the name) or update the `src` path in `Logo.tsx`. A vector fallback mark is also kept at `public/logo.svg`.

## Gallery, section & Onam images

Real photos live in `public/images/` and are referenced from:

- `src/data/gallery.ts` — the masonry gallery (4 photos per category)
- `src/data/onam.ts` — the Onam day-timeline (morning / evening / night)
- `src/components/About/About.tsx` — the About section photo (`about-friends.jpg`)

To use the club's own photos, replace the files in `public/images/` (keeping the names) or update the `src` paths. The current images are licensed-free stock photos used as stand-ins.

## Accessibility & SEO

- Semantic landmarks, skip-to-content link, visible focus rings, keyboard-navigable lightbox and mobile menu
- `prefers-reduced-motion` respected globally
- Per-page `<title>` / meta description via `useSeo`
- Open Graph + Twitter cards + JSON-LD `Organization` schema in `index.html`

## Deploy on Vercel

The repo includes `vercel.json` with an SPA rewrite so client-side routes work on refresh.

1. Push to GitHub.
2. Import the repo in Vercel — it auto-detects Vite.
3. Build command `npm run build`, output directory `dist/`. Deploy.

Any static host works the same way (Netlify, Cloudflare Pages, GitHub Pages) — just serve `dist/` with an SPA fallback to `index.html`.
