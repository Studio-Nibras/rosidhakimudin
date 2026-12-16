# Rosid Portfolio

A fresh React + Vite portfolio starter with GSAP, ScrollTrigger, GSAP Flip, Lenis, responsive layouts, and project case-study routes.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy

Import this folder/repository into Vercel. The included `vercel.json` rewrites client-side routes to `index.html`.

## Customize first

1. Edit `src/data/content.js` for projects, experience, and technology lists.
2. Replace the placeholder image URLs in `src/data/content.js` and `.work-expansion-image` in `src/styles/global.css`.
3. Update email and social URLs in `src/components/Footer.jsx` and `src/sections/Contact.jsx`.
4. Review role descriptions, dates, statistics, and skill levels for accuracy before publishing.
5. Update title, description, and Open Graph metadata in `index.html`.

## Animation notes

- Lenis is synchronized with GSAP's ticker in `src/hooks/useLenis.js`.
- ScrollTrigger drives image expansion, rolling statistics, reveal effects, and sideways typography.
- Project cards record their source geometry and the detail page performs an animated media reveal. This is a lightweight shared-transition treatment; refine it into a full GSAP Flip route transition if desired.
- `prefers-reduced-motion` disables Lenis and most scroll-linked entrance animations.

## Important before launch

All copy, dates, metrics, project outcomes, email addresses, social links, and images are starter content. Replace placeholders with verified information. The hero uses a lightweight React Three Fiber torus-knot sculpture with a CSS fallback. Replace the geometry/material in `src/components/HeroObject.jsx` or add a custom model under `public/models/`.
# rosidhakimudin
