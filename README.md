# FORMWOOD — Custom Interior & Woodwork Studio (Multi-Page Website)

A premium, modern, client-ready 8-page website built for **Formwood – Custom Interior & Woodwork Studio**, an Interior Carpenter & Architectural Woodwork Contractor. Crafted using **pure HTML5, CSS3, and Vanilla ES6+ JavaScript** with zero framework bloat.

---

## Key Highlights

- **8 Complete Pages:**
  1. `index.html` — **Home 1:** Premium Craftsmanship & Interior Showcase (Full-screen cinematic hero, editorial split intro, interactive expanding service accordion, asymmetrical project showcase, 3D tilt cards, 5-step work process timeline, consultation CTA)
  2. `pages/home-2.html` — **Home 2:** Modern Design & Project Experience (Split-screen 3-image collage hero, interactive tabbed room inspiration, 3 working before/after drag sliders, `#collection` Custom Woodwork Collection, materials & finish swatches, client testimonial slider, consultation CTA)
  3. `pages/about.html` — **About Us:** Heritage story, mission & sustainability philosophy, core values, master craftsmen team
  4. `pages/services.html` — **Services:** Alternating architectural deep-dives for Custom Wardrobes, TV Units & Entertainment Walls, Custom Wooden Doors, plus an 8-item visual showcase of Additional Woodwork
  5. `pages/gallery.html` — **Gallery:** 9 working category filters, 14-item masonry grid with full-screen keyboard/swipe lightbox, and 3 featured project case study spotlights
  6. `pages/contact.html` — **Contact & Site Visit Booking:** Clickable contact channels, validated Site Visit Booking Form with reference image upload preview, 5 planning benefits, studio map, and 7-item FAQ accordion
  7. `pages/404.html` — **Custom 404 Page** with quick navigation shortcuts
  8. `pages/coming-soon.html` — **Coming Soon Page** with live countdown timer and launch notification signup
- **90 Unique Local Interior & Woodworking Photographs:**
  - Every photo is saved locally in `assets/images/` in `.webp`, mobile `-sm.webp` (`srcset`), and `.jpg` fallback formats.
  - Zero external image URLs or hotlinks; zero repeated images across the entire site (verified via SHA-256 hashes in [`documentation/IMAGE_MANIFEST.md`](./documentation/IMAGE_MANIFEST.md)).
- **Bespoke Palette & Editorial Typography:**
  - Deep Walnut Brown (`#3B2418`), Warm Ivory (`#F6EFE4`), Muted Bronze (`#A47E4F`), and Deep Espresso Dark Mode.
  - Paired with `Cormorant Garamond` (headings) and `DM Sans` (body/UI) on an 8px spacing scale.
- **Strictly Separated Viewport Architecture (Mobile, Tab & 1024 Views):**
  - **Mobile View (`assets/css/mobile.css`):** Scoped exclusively to Mobile screens (`< 768px` / `max-width: 767.98px`). Edits made here only affect mobile devices.
  - **Tab View (`assets/css/tab.css`):** Scoped exclusively to Tablets (`768px` to `1023.98px`). Edits made here only affect tablet devices.
  - **1024 View (`assets/css/desktop-1024.css`):** Scoped exclusively to 1024px and Desktop screens (`>= 1024px`). Edits made here only affect 1024+ views.
  - **Base Foundations (`assets/css/style.css`):** Global design tokens, resets, typography, and shared component styles.
- **Full Dark/Light Mode & RTL Support:**
  - OS preference detection + `localStorage` persistence (`try/catch` guarded) and dedicated `assets/css/dark-mode.css` & `assets/css/rtl.css`.
- **WCAG 2.1 AA Accessible & SEO Ready:**
  - Semantic landmarks, single `<h1>` per page, skip links, keyboard-navigable tabs/accordions/lightbox/sliders, `prefers-reduced-motion` support, JSON-LD `HomeAndConstructionBusiness` schema, `sitemap.xml`, and `robots.txt`.

---

## Quick Start

Serve the repository root with any static HTTP server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080/index.html`.

For full customization instructions, color/font tokens, and the 90-image manifest, see [`documentation/README.md`](./documentation/README.md) and [`documentation/IMAGE_MANIFEST.md`](./documentation/IMAGE_MANIFEST.md).

