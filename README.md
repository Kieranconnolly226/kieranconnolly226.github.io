# ~/smb — Stewar Marín Bedoya

Personal portfolio of a Full Stack Software Engineer based in Medellín, Colombia.

**Live:** [is-stu.github.io](https://is-stu.github.io) · [English version](https://is-stu.github.io/en/)

<p align="center">
  <img src="docs/screenshot-desktop.png" alt="Portfolio home page on desktop, dark theme" width="72%" />
  &nbsp;
  <img src="docs/screenshot-mobile.png" alt="Portfolio home page on mobile, English version" width="22%" />
</p>

## Highlights

- **Static and fast:** built with [Astro](https://astro.build); the only JavaScript shipped is a few lines for the theme toggle and the hero spotlight.
- **Bilingual (ES/EN)** with Astro's built-in i18n routing: Spanish at `/`, English at `/en/`. All copy lives in two JSON files, and TypeScript fails the build if a translation is missing.
- **Terminal-inspired design:** typing effect, a mouse-following spotlight and scroll-driven reveals, mostly in pure CSS.
- **Light and dark themes** with a cross-fade powered by the View Transitions API.
- **Accessible by default:** semantic HTML, visible focus styles, and every animation respects `prefers-reduced-motion`.
- **SEO ready:** canonical URLs, `hreflang` alternates and Open Graph tags with a custom preview image.
- **Self-hosted fonts** (Geist and Geist Mono) through Astro's Fonts API, so no third-party font CDN at runtime.
- **Continuous deployment** to GitHub Pages with GitHub Actions on every push to `main`.

## Tech stack

| Area          | Tools                                                             |
| ------------- | ----------------------------------------------------------------- |
| Framework     | Astro 7, TypeScript (strict)                                      |
| Styling       | Plain CSS with custom properties, scoped component styles         |
| Icons         | Simple Icons, inlined as SVG at build time                        |
| Motion        | CSS animations, scroll-driven animations, View Transitions API    |
| Quality       | `astro check` for type checking                                   |
| Deploy        | GitHub Actions (`withastro/action`) → GitHub Pages                |

## Project structure

```text
├── .github/workflows/deploy.yml   # Build and deploy to GitHub Pages
├── docs/                          # README screenshots
├── public/                        # Favicons and Open Graph image (served as-is)
├── scripts/
│   ├── assets/                    # Sources for the generated images
│   └── generate-assets.mjs        # Renders og-image.png and icons with headless Chrome
└── src/
    ├── components/                # Hero, Experience, About, Certifications, TechChips, toggles
    ├── data/                      # Profile, work history, certifications and tech icons
    ├── i18n/                      # es.json, en.json and the t() helper
    ├── layouts/Base.astro         # <head>, SEO tags, header
    ├── pages/                     # index.astro (ES) and en/index.astro (EN)
    └── styles/global.css          # Design tokens, reset and shared utilities
```

## Getting started

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:4321
```

| Command        | What it does                                                    |
| -------------- | --------------------------------------------------------------- |
| `pnpm dev`     | Start the dev server                                            |
| `pnpm build`   | Build the production site into `dist/`                          |
| `pnpm preview` | Serve the production build locally                              |
| `pnpm check`   | Type-check `.astro` and `.ts` files                             |
| `pnpm assets`  | Regenerate the Open Graph image and icons (needs Chrome)        |

## Editing content

- **Text in both languages:** `src/i18n/es.json` and `src/i18n/en.json`. Spanish is the source of truth for the keys.
- **Name, links and stack:** `src/data/profile.ts`.
- **Work history:** `src/data/experience.ts` (each entry holds both languages side by side).
- **Certifications and courses:** `src/data/certifications.ts`.
- **Tech icons:** `src/data/tech-icons.ts` maps each technology name to its [Simple Icons](https://simpleicons.org) logo.
- **Colors and spacing:** the custom properties at the top of `src/styles/global.css`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with pnpm and publishes `dist/` to GitHub Pages.
