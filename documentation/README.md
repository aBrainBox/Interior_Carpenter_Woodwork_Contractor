# WOODORA — Official Developer & Client Documentation

Welcome to the documentation for **Woodora – Custom Interior & Woodwork Studio**, a premium, multi-page website built with **HTML5, CSS3, and Vanilla ES6+ JavaScript** (zero external frameworks, zero React/Bootstrap, GitHub Pages ready).

---

## Table of Contents

1. [Installation & Deployment](#1-installation--deployment)
2. [Folder & Page Structure](#2-folder--page-structure)
3. [Customizing Colors, Fonts & Content](#3-customizing-colors-fonts--content)
4. [Interactive Components Guide](#4-interactive-components-guide)
5. [Image Rules & Manifest](#5-image-rules--manifest)
6. [Credits](#6-credits)
7. [Changelog](#7-changelog)
8. [Support](#8-support)

---

## 1. Installation & Deployment

### Local Development
Because Woodora uses ES6 JavaScript modules (`<script type="module" src="assets/js/main.js">`), serve the root folder over any local HTTP server:

```bash
# Option A: Using Python 3
python -m http.server 8080

# Option B: Using Node.js npx serve
npx serve .
```
Then open `http://localhost:8080` in your browser.

### Deploying to GitHub Pages / Netlify / Vercel
All stylesheet, script, navigation, and image paths use **strict relative paths** (`assets/...` from `index.html`, and `../assets/...` from `pages/*.html`).
- **GitHub Pages:** Push the repository to GitHub, navigate to **Settings → Pages**, and select `main` branch (`/ (root)`). The site works out-of-the-box under both root domains and `/repo-name/` subpaths.

---

## 2. Folder & Page Structure

```text
woodora/
├── index.html                  # Home 1 – Premium Craftsmanship & Interior Showcase (7 sections)
├── pages/
│   ├── home-2.html             # Home 2 – Modern Design & Project Experience (7 sections)
│   ├── about.html              # About Us – Story, Mission, Values, Craftsmen Team
│   ├── services.html           # Services – Wardrobes, TV Units, Doors, 8 Additional Services
│   ├── gallery.html            # Gallery – 9 Category Filters, 14-Item Masonry, Lightbox, Spotlights
│   ├── contact.html            # Contact – Channels, Site Visit Booking Form, Planning, Map, 7 FAQs
│   ├── 404.html                # Custom 404 Error Page with Navigation Shortcuts
│   └── coming-soon.html        # Coming Soon / Maintenance Page with Live Countdown
├── assets/
│   ├── css/
│   │   ├── style.css           # Core Design System, 8px Scale, Layouts, Components
│   │   ├── dark-mode.css       # Deep Espresso Dark Theme Overrides ([data-theme="dark"])
│   │   └── rtl.css             # Right-to-Left Layout Overrides ([dir="rtl"])
│   ├── js/
│   │   ├── main.js             # Modular ES6+ Application Logic
│   │   └── plugins/
│   │       └── icons.js        # Local Lucide Vector Icon Library (Zero CDN dependencies)
│   ├── images/
│   │   ├── home-1/             # 13 unique photos (.webp, -sm.webp, .jpg)
│   │   ├── home-2/             # 31 unique photos (.webp, -sm.webp, .jpg)
│   │   ├── about/              # 8 unique photos (.webp, -sm.webp, .jpg)
│   │   ├── services/           # 15 unique photos (.webp, -sm.webp, .jpg)
│   │   ├── gallery/            # 18 unique photos (.webp, -sm.webp, .jpg)
│   │   ├── contact/            # 3 unique photos (.webp, -sm.webp, .jpg)
│   │   └── common/             # 2 unique photos (.webp, -sm.webp, .jpg)
│   └── fonts/
│       └── README.md           # Instructions for optional offline WOFF2 hosting
├── documentation/
│   ├── README.md               # Complete Technical & Customization Guide
│   └── IMAGE_MANIFEST.md       # Full 90-Image Manifest with SHA-256 Hashes & Locations
├── sitemap.xml
├── robots.txt
└── README.md
```

---

## 3. Customizing Colors, Fonts & Content

### Changing Brand Colors
Open `assets/css/style.css` and locate `:root` at the top of the file:

```css
:root {
  --color-walnut: #3B2418;       /* Deep Walnut Brown */
  --color-ivory: #F6EFE4;        /* Warm Ivory Background */
  --color-bronze: #A47E4F;       /* Muted Bronze Accents & Primary CTAs */
  --color-charcoal: #241E1B;     /* Primary Body Text */
}
```
Dark mode variables can be customized in `assets/css/dark-mode.css` under `html[data-theme="dark"]`.

### Changing Typography
Update the `<link>` tag in the `<head>` of each HTML file and modify the font tokens in `assets/css/style.css`:

```css
:root {
  --font-heading: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Connecting the Site Visit Form (Formspree / Netlify)
In `pages/contact.html`, locate `<form id="site-visit-form" ...>`:
- **Formspree:** Replace `action="https://formspree.io/f/woodora-site-visit-placeholder"` with your actual Formspree endpoint.
- **Netlify Forms:** Add `data-netlify="true"` to the `<form>` element.

---

## 4. Interactive Components Guide

- **Dark / Light Mode Toggle (`#theme-toggle`):** Automatically detects OS `prefers-color-scheme: dark` and persists user preference in `localStorage` (`woodora_theme`).
- **RTL / LTR Switch (`#rtl-toggle`):** Toggles `dir="rtl"` and `dir="ltr"` on `<html>` and persists in `localStorage` (`woodora_dir`).
- **3D Tilt Cards (`.tilt-card`):** Mouse-position-driven subtle 3D perspective tilt with dynamic glare and wood-grain sheen sweep. Automatically disabled on touch devices and when `prefers-reduced-motion: reduce` is enabled. All card icons and text are center-aligned across mobile, tablet, and desktop.
- **Before & After Drag Sliders (`.ba-slider` on Home 2):** Mouse, touch, and keyboard accessible comparison sliders driven by `<input type="range" class="ba-range-input">`.
- **Gallery Filters & Lightbox (`pages/gallery.html`):** Filter buttons match space-separated `data-category` attributes; clicking any item opens the full-screen keyboard- and swipe-enabled lightbox.

---

## 5. Image Rules & Manifest

All **90 unique interior and woodworking photographs** are stored locally in `assets/images/` in `.webp`, `-sm.webp`, and `.jpg` formats.
See [IMAGE_MANIFEST.md](./IMAGE_MANIFEST.md) for the complete table listing every file, dimensions, SHA-256 digest, page, section, and descriptive alt text.

---

## 6. Credits

- **Typography:** Google Fonts (`Cormorant Garamond` & `DM Sans`)
- **Icons:** Lucide Icons (embedded locally in `assets/js/plugins/icons.js`)
- **Photography:** Curated architectural interior & woodworking photography (processed locally into WebP & JPEG)

---

## 7. Changelog

### Version 1.0.0 (November 2026)
- Initial production release of Woodora (8 pages, dark mode, RTL support, 90 unique local WebP/JPG images, full accessibility & SEO).

---

## 8. Support

For customization assistance or technical inquiries regarding the Woodora template:
- **Email:** `studio@woodoracraft.com`
- **Documentation:** Review inline `TODO:` comments in `assets/css/style.css`, `assets/js/main.js`, and `pages/contact.html`.

