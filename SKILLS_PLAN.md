# SKILLS_PLAN.md — 7th Heaven Cafe, Kankavli

This document maps every skill from the project brief and Antigravity skill library to the image-first, mobile-first website architecture (with all 3D / WebGL steps removed).

| # | Skill (Brief / Antigravity Equivalent) | Scope / Section | Status | Application / Justification |
|---|---|---|---|---|
| 1 | `read-uploaded-files` (File & Vision Inspection) | Assets & Verification | **Used** | Inspected all Stitch mockups, `7th_heaven_cafe_kankavli_design_system.md`, reference cafe screenshots, logo, and generated contact-sheet outputs. |
| 2 | `headless-browser` (`playwright-core` + Chrome) | All Sections (`360px` & `1280px`) | **Used** | Captures and inspects `360px` and `1280px` screenshots across Hero, Menu, Ambience, Order Your Cake, Find Us, and Footer, plus DOM/contrast checks. |
| 3 | `design-system` (`ui-ux-pro-max` / Stitch Tokens) | Global Foundation | **Used** | Maintains Stitch CSS variables (`#FF5A00`, `#B5452B`, `#FFF4E8`, `#1E1512`, `#FFFFFF`, radii, spacing, motion, typography) in `src/styles/tokens.css` and `tailwind.config.ts`. Zero hardcoded colours/sizes. |
| 4 | `font-pairing` (`frontend-design`) | Typography | **Used** | Loads `Barlow Condensed` (700, 800), `Kaushan Script` (400, thicker readable script), and `DM Sans` (400, 500, 700). |
| 5 | `component-kit` (`emil-design-eng`) | Reusable UI Kit | **Used** | Reusable `PillLabel`, `Button`, `MenuCard`, `SectionHeading`, `ActionBar`, `OfferBanner`, and `DemoImage` (with branded orange-to-brick gradient fallback). |
| 6 | `generate-image` (`image-generator` subagent + `sharp`) | Hero, Menu, Ambience, Cake Builder | **Used (13/20 + 1 reused; 7 quota-blocked)** | Generated 13 reference-guided WebP images (passed `/reference-images/` via `ImagePaths`), reused `custom-vehicle-cake.webp` as `theme-vehicle.webp`, built `/reference/image-contact-sheet.png`, and documented `docs/IMAGE_LOG.md`. Remaining 7 flavour/theme images hit `HTTP 429` (`~5h` quota reset) and use `DemoImage` branded gradient fallback. |
| 7 | `gsap-react` + `gsap-scrolltrigger` | Hero, Ambience | **Used** | Gentle staggered fade-up hero reveal and soft parallax on hero & ambience photos; disabled under `prefers-reduced-motion`. Scroll cake-slice story dropped per Part A. |
| 8 | `animate` + `gestures` | Menu, Offers & Happy Customers, Load Intro | **Used** | Hover zoom on menu/builder photos, interactive modal transitions, draggable Happy Customers photo carousel, and short logo load transition (`LoadIntro`). |
| 9 | `mobile-native` | Global Mobile UX (`360px`) | **Used** | Above-the-fold Hero trust bar + collage on `360px`, sticky `Call / WhatsApp / Map` bottom `ActionBar`, `touch-action: pan-y`, minimum `16px` body and `14px` label sizing. |
| 10 | `fix-layout-shift` | Performance & Core Web Vitals | **Used** | Zero Three.js bundle bloat, lazy-loaded below-the-fold sections & `loading="lazy"` + `decoding="async"` images, explicit `width`/`height` on every image, `CLS <= 0.01`. |
| 11 | `impeccable` (Accessibility & SEO) | Find Us, SEO, Contrast | **Used** | Semantic landmarks, WCAG AA contrast across every pair, keyboard navigation, `LocalBusiness` JSON-LD, Open Graph tags, `sitemap.xml`, `robots.txt`, and logo favicon. |

### Removed / Skipped Skills (with Justification)
- `threejs-react-three-fiber`, `threejs-fundamentals`, `threejs-materials`, `threejs-lighting`, `threejs-postprocessing`, `threejs-performance`: **Removed** per Part A — `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `postprocessing`, and `@types/three` were removed from `package.json` for fast mobile loading (< 200KB gzipped JS).
- `animate-expo`: Skipped — web project (Vite + React), not React Native / Expo.
- `gsap-frameworks`: Skipped — React codebase (`gsap-react` used instead of Vue/Svelte).
- `write-swift`: Skipped — not an iOS/Swift codebase.
- `trader-*` / `kling-ai`: Skipped — unrelated domain plugins.
