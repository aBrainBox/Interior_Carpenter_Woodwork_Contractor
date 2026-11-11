# Woodora Typography & Fonts Directory

Woodora uses a two-font pairing configured in `assets/css/style.css`:
- **Heading Serif:** `Cormorant Garamond` (Weights: 500, 600, 700, 600i)
- **Body & UI Sans:** `DM Sans` (Weights: 400, 500, 600, 700)

By default, these are loaded asynchronously with `display=swap` from Google Fonts with fallback to system serif (`Georgia`) and system sans-serif. To self-host `.woff2` files offline, drop `CormorantGaramond-*.woff2` and `DMSans-*.woff2` in this directory (`assets/fonts/`) and uncomment `@font-face` rules in `assets/css/style.css`.

