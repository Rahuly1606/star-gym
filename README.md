# STARS GYM — Premium Fitness Website

A dark, cinematic, editorial multi-page frontend for **STARS GYM**, a fitness centre in
Tadepalle, Andhra Pradesh. Built as a complete Next.js App Router project — not a template,
not a single landing page.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion ·
GSAP ScrollTrigger · Lucide React · next/image · Geist (local font)

---

## Quick start (Windows / macOS / Linux)

Requirements: **Node.js 18.18+** (20 or 22 recommended) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
# → http://localhost:3000

# 3. Production build (optional)
npm run build
npm start

# 4. Type check
npm run typecheck
```

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the
production domain — used for canonical URLs, Open Graph tags and the sitemap.

---

## Routes

| Route | Description |
| --- | --- |
| `/` | Full homepage — hero, credibility stats, interactive program showcase, program preview, benefits, about, instructors, membership, gallery, reviews, FAQ, final CTA |
| `/about` | Editorial brand page — philosophy, environment, photography, location |
| `/programs` | Asymmetric program grid |
| `/programs/[slug]` | Dynamic program detail (6 program pages, static-generated; unknown slugs → 404) |
| `/trainers` | Instructor roster with interactive profile slots |
| `/membership` | Three plans, enquiry steps, membership FAQ, contact strip |
| `/contact` | Validated enquiry form + address, hours, socials, map link |
| `/sitemap.xml`, `/robots.txt` | Generated SEO files |

---

## Where to edit content

All business data is separated from the UI. Nothing is hard-coded in components.

| File | Contains |
| --- | --- |
| `src/data/site.ts` | Brand, address, phone, WhatsApp number, rating, reviews, hours, socials, maps links, nav, enquiry types |
| `src/data/images.ts` | **Central image registry** — every photograph on the site |
| `src/data/programs.ts` | Six training focuses: copy, objectives, benefits, images |
| `src/data/trainers.ts` | Instructor profile slots (currently honest placeholders) |
| `src/data/memberships.ts` | Monthly / quarterly / annual plans and their facts |
| `src/data/gallery.ts` | Gallery images, captions and masonry spans |
| `src/data/faqs.ts` | FAQ questions, answers, categories |

### Replacing images with real STARS GYM photography

1. Put files in `public/images/` (e.g. `public/images/hero.jpg`).
2. In `src/data/images.ts`, change the entry's `src` from the Unsplash URL to
   `/images/hero.jpg` and update `alt`.
3. Nothing else needs editing — every usage goes through that registry.

If you keep remote images, the Unsplash domain is whitelisted in `next.config.mjs`.

### Supplying real trainer information

Open `src/data/trainers.ts`, set `name`, `role`, `experience`, `expertise`, `bio`,
replace `image`, and set `isPlaceholder: false`. The UI is built to present verified
profiles; until then every slot is clearly labelled “awaiting details” — no fictional
staff are presented as real employees.

### Supplying real prices

Update `src/data/memberships.ts`: replace `priceLabel` (e.g. `"₹1,499 / month"`) and the
`facts` rows with confirmed inclusions. Until then the site correctly shows
**“Contact for pricing”** and never invents numbers.

---

## Honesty rules baked into the build

This is a frontend-only phase and the site is deliberately conservative with facts:

- No invented prices, trainer names, testimonials, awards, certifications or facilities.
- Google rating (4.9) and review count (713) are the only review claims, linked to the
  gym’s Google listing.
- Program categories are labelled “proposed training focuses”; availability is
  confirmed by the gym at enquiry.
- The contact form **does not pretend to send messages**. It validates input, prepares
  a message locally, and hands off to WhatsApp or a phone call with an explicit note.
- Sunday opening hours are not published and the site says so.
- Gallery note: photography is illustrative until official photos are supplied.

---

## Structure

```
src/
  app/                 # routes, layout, SEO (metadata, sitemap, robots, JSON-LD)
  components/
    layout/            # Navbar, Logo, AnnouncementBar, Footer, ScrollProgress
    sections/          # Hero, Stats, ProgramsShowcase, Gallery, FAQ, ContactForm, …
    ui/                # Button, SplitText, MediaReveal, Accordion, Lightbox, …
  data/                # all business content (see table above)
  hooks/               # useScrollProgress
  lib/                 # utils (WhatsApp links, tel/maps), SEO helpers
```

Motion: Framer Motion for reveals, crossfades, accordion and lightbox transitions;
GSAP ScrollTrigger for the parallax CTA section; a subtle client-side route fade.
All motion respects `prefers-reduced-motion`, and touch devices get native scroll
(homepage program showcase becomes a snap-scroll carousel on mobile).

Accessibility: semantic landmarks, skip link, labelled form fields with inline errors,
`aria-expanded` accordions, keyboard-navigable lightbox (Esc / ← / →), visible focus
states, reduced-motion support, alt text on every image.

SEO: unique metadata and Open Graph tags per route, canonical URLs, LocalBusiness /
ExerciseGym structured data (verified fields only), sitemap and robots.

Performance: static prerendering for all pages, `next/image` with responsive sizes and
lazy loading, local Geist font (no font network request), minimal client JS and no
layout-shift-prone animation.

---

## Backend readiness

The enquiry flow is isolated in `src/components/sections/ContactForm.tsx`. To connect a
real backend later, replace the local `preparing → ready` step in `handleSubmit` with an
API call and keep the honest confirmation copy only for genuine success. Types and data
shapes live in `src/data/` so API responses can reuse them.

---

## Verified

- `npm run build` — all 17 routes compile and prerender.
- Automated browser pass (Playwright): every route loads with zero console errors,
  no horizontal overflow at 390 px, mobile menu opens/closes on navigation, program
  switcher, gallery lightbox (arrows + Escape), FAQ category filter and accordion,
  Indian mobile/email validation, success state, WhatsApp handoff message contents,
  copy-to-clipboard, 404 for unknown program slugs, sitemap/robots, all internal links
  and anchor offsets under the fixed navbar.
