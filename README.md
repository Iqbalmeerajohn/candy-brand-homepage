# CHOMPY — Little Bites of Happiness

A playful, fully responsive candy-brand homepage, built as a web development internship
assignment. CHOMPY is a fictional brand invented for the task: the brief asked for a
homepage that reads like a real modern candy company rather than a college project, so the
work went into brand identity, illustration, motion and responsive craft rather than extra
features.

## Live Demo

_Deployment pending — the Vercel URL will be added here once the project is deployed._

## GitHub

https://github.com/Iqbalmeerajohn/candy-brand-homepage

## Tech Stack

- **Next.js** 16 (App Router, statically prerendered)
- **React** 19
- **TypeScript** (strict, no `any`)
- **Tailwind CSS** v4 (CSS-first `@theme` tokens)
- **Framer Motion** (scroll reveal) + CSS keyframes (ambient motion)
- **Lucide React** (icons)

Fonts are Fredoka + Nunito, self-hosted via `next/font/google`. Deployed on Vercel.

No backend, no database, no auth — the brief explicitly excluded them.

---

## Sections

Every section required by the brief, in order:

1. **Header / navigation** — sticky bar that condenses into a floating pill on scroll, with
   an active-section indicator, a CTA, and a full-screen mobile sheet.
2. **Hero** — headline, description, primary + secondary CTA, trust row, and an animated
   candy scene.
3. **About the brand** — short story, three stats, illustrated panel with an overlapping badge.
4. **Products** — four candy cards, each with its own flavour colour, illustration, description,
   price and link.
5. **Why CHOMPY** — four reasons on flavour-tinted cards with SVG icons.
6. **Final CTA** — full-bleed brand band with candy scenery.
7. **Footer** — wordmark, tagline, navigation, social placeholders, contact details, copyright.

A flavour marquee sits between the story and the shelf.

---

## Design

**Playful content, disciplined layout.** The brief asked for *fun* and *professional* in the
same breath, so the candy carries the personality while the system underneath stays strict.

- **Colour** — one brand hue (rose `#E11D48`) on a tinted ground. Four flavour accents
  (grape, caramel, mint, blue raspberry) are scoped to product and feature surfaces only and
  never touch a heading, a button or a section background.
- **Type** — Fredoka for display at 28px and up, Nunito for everything read at length.
  One `clamp()`-based scale, set once.
- **Shape** — three radii, pill buttons, and shadows tinted with the brand hue instead of black.
- **Spacing** — an 8px scale with identical section padding throughout, enforced by a single
  `<Container>` component.

### Illustrations

All candy art is **hand-authored SVG** built from primitives, drawn as React components in
`components/art/`. Every sweet shares one face and one highlight treatment, so four different
candies still read as one brand. Nothing depends on a unique DOM id, so the same illustration
can appear twice on a page. The result is a cohesive art style at roughly zero image weight,
with no licensing questions and nothing that can 404 after deploy.

---

## Features

- Fully responsive from 320px up — verified at 320 / 375 / 768 / 1024 / 1440 with no horizontal scroll
- Sticky navbar with scroll state and `IntersectionObserver` active-link highlighting
- Accessible mobile menu: focus management, body scroll lock, `Escape` to close, closes on link tap
- Scroll-reveal with staggered product and feature cards
- Card hover: lift, shine sweep, illustration scale, rotating dashed ring
- Ambient floating candy and twinkling sparkles
- Infinite CSS flavour marquee
- Full `prefers-reduced-motion` support across both the CSS and Framer Motion layers
- Visible focus rings, semantic landmarks, skip link, single `h1`, no heading-level skips
- Working navigation — every anchor resolves, contact details are real `mailto:` / `tel:` links
- Open Graph + Twitter metadata, themed favicon
- Statically prerendered; the hero is a Server Component and ships no JavaScript

---

## Project Structure

```
app/
  layout.tsx            fonts, metadata, motion provider
  page.tsx              composes the sections, nothing else
  globals.css           design tokens, keyframes, reduced-motion
components/
  art/                  candy characters, decorative shapes, social glyphs
  sections/             Navbar, Hero, About, FlavorTicker, Products,
                        WhyChooseUs, FinalCta, Footer
  ui/                   Container, Button, SectionHeading, Reveal,
                        ProductCard, Logo, MotionProvider
lib/
  data.ts               products, features, nav, flavour themes, contact
  types.ts              shared interfaces
```

`sections/` own layout and are used once; `ui/` own appearance and are reused. Content lives
in `lib/data.ts`, so adding a fifth candy means adding an object, not editing JSX. Only
`Navbar` and the motion wrappers are Client Components — every section renders on the server.

---

## Run Locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build   # production build
npm run lint    # eslint
npx tsc --noEmit  # type check
```

---

## Notes

CHOMPY is a fictional brand created for this task. Product names, prices, contact details and
social profiles are invented. The social links point at each platform's home page rather
than an invented handle that could belong to a real account.
