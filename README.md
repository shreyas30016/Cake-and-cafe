# 7th Heaven Cafe, Kankavli — Website Demo

Fast, image-based, mobile-first website demo for **7th Heaven Cafe, Kankavli** (`@7th_heaven_kankavli`), built with Vite, React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, and Framer Motion.

## Run Locally

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

Verify every image in `src/data/images.ts` against dimensions and file-size rules (< 200 KB):

```bash
npm run check:images
```

## Edit Content

All business copy, menu items, cake options, offers, and contact details live in typed data files under `src/data/`:

- `src/data/site.ts` — hero copy, headings, announcement bar, and navigation labels
- `src/data/menu.ts` — 5 menu categories, item names, plain-English descriptions, veg/non-veg indicators (`price: null` renders `"Ask on WhatsApp"`)
- `src/data/builder.ts` — Order Your Cake flavours, weights, shapes, and theme gallery options
- `src/data/offers.ts` — offers cards and Happy Customers carousel slides
- `src/data/contact.ts` — phone (`9322941144`), WhatsApp helper, Instagram links (`@7th_heaven_kankavli`, `@7th_heaven_kudal`), and address/hours `TODO` placeholders
- `src/data/images.ts` — single source of truth for all image paths, dimensions, and alt text

## Swapping images

Every AI-generated demo placeholder image is tagged with `data-demo-image="true"` and loaded strictly via `src/data/images.ts`. To swap in real cafe photos without changing code:

**Same filename, replace the file, refresh.**

Keep these exact filenames inside `public/assets/demo/` and stay under `200 KB` per WebP file:

| Filename (`public/assets/demo/`) | Format | Required Size | Usage |
|---|---|---|---|
| `hero-cake.webp` | WebP | `800×800` | Hero collage centerpiece cake |
| `red-velvet.webp` | WebP | `800×800` | Menu: Red Velvet Cake slice |
| `burger-fries.webp` | WebP | `800×800` | Hero collage & Menu: Classic Burger & Fries |
| `peach-iced-tea.webp` | WebP | `800×800` | Hero collage & Menu: Peach Iced Tea |
| `iced-americano.webp` | WebP | `800×800` | Menu: Iced Americano |
| `cheesecake.webp` | WebP | `800×800` | Menu: Cheesecake Slice |
| `chocolate-shake.webp` | WebP | `800×800` | Menu: Thick Chocolate Shake |
| `custom-vehicle-cake.webp` | WebP | `800×800` | Menu: Custom Theme Celebration Cake |
| `ambience-brick-wall.webp` | WebP | `1600×900` | Hero backdrop & Ambience frame |
| `ambience-edison-bulbs.webp` | WebP | `1600×900` | Ambience frame & carousel |
| `ambience-pastry-counter.webp` | WebP | `1600×900` | Ambience frame & carousel |
| `flavour-red-velvet.webp` | WebP | `800×800` | Cake order: Red Velvet photo card (`pendingFallback: true`) |
| `flavour-chocolate.webp` | WebP | `800×800` | Cake order: Chocolate Truffle photo card |
| `flavour-butterscotch.webp` | WebP | `800×800` | Cake order: Butterscotch photo card |
| `flavour-pineapple.webp` | WebP | `800×800` | Cake order: Fresh Pineapple photo card (`pendingFallback: true`) |
| `flavour-black-forest.webp` | WebP | `800×800` | Cake order: Black Forest photo card (`pendingFallback: true`) |
| `flavour-vanilla.webp` | WebP | `800×800` | Cake order: Classic Vanilla photo card (`pendingFallback: true`) |
| `theme-birthday.webp` | WebP | `800×800` | Cake order: Classic Birthday (`pendingFallback: true`) |
| `theme-vehicle.webp` | WebP | `800×800` | Cake order: Vehicle & Jeep Theme |
| `theme-princess.webp` | WebP | `800×800` | Cake order: Princess Butterfly (`pendingFallback: true`) |
| `theme-floral.webp` | WebP | `800×800` | Cake order: Floral Buttercream (`pendingFallback: true`) |

Note: When adding any file marked `pendingFallback: true`, remove `pendingFallback: true` from its entry in `src/data/images.ts` and run `npm run check:images`.

## Deploy to Vercel

1. Push the project folder to GitHub (note `.gitignore` excludes `reference/`, `reference-images/`, and `design/`).
2. Import into Vercel (or run `npx vercel`):
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
3. Before going live on a custom domain, replace the placeholder URL in `public/sitemap.xml` and fill all `TODO` items (address, opening hours, seasonal offer, menu prices, final cafe photos, and logo transparency check).
