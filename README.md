# BellPoint

**Everything Connected. One Ecosystem.**

BellPoint is a connected digital ecosystem being developed for businesses, customers and suppliers — initially focused on restaurants, cafes, hotels and hospitality businesses, with long-term international expansion ambitions.

> **Status: Coming Soon.** Primary market: India, with long-term international expansion ambitions.

This is the corporate brand & ecosystem information website — it is **not** an ordering interface, a QR menu, a food delivery app or a billing product. It explains the vision, planned capabilities, roadmap and upcoming applications honestly, without claiming unfinished products are live.

## Stack

- Static HTML + CSS + vanilla JS (no build step, no framework)
- Inter (400/500/600/700) via Google Fonts
- **BellPoint navy/blue design system**: Deep Navy `#101B35`, Dark Background `#0B1220`, Electric Blue `#356DFF`, Cyan Accent `#38C8D9`, Off White `#F8FAFC`, text `#D7DEF0`, muted `#64748B`, subtle neutral borders
- Original SVG connected-ecosystem diagram as the hero visual (no stock photo, no fake dashboard)
- Consistent BellPoint logo across nav, footer, favicon and social preview (mark + wordmark)
- Lucide-style line icons (inline SVG, no icon font)
- Mobile-first responsive design with an independent accessible drawer
- All animation gated behind `html.js` and `prefers-reduced-motion` — content is fully visible with animations disabled
- SEO: semantic HTML, Open Graph + Twitter card metadata, JSON-LD Organization, sitemap.xml, robots.txt

## Structure

```
index.html          # full single-page site (Home/About/Ecosystem/Solutions/Industries/Vision/Roadmap/Contact)
static/
  style.css         # design system (BellPoint navy/blue, Inter, reduced-motion safe)
  app.js            # nav drawer, scroll-spy, 8 solution cards, industries, why, technology, 4-phase roadmap, honest form + honeypot
assets/
  bellpoint-mark.svg / -dark.svg      # logo mark (blue gradient, light / dark)
  bellpoint-logo.svg / -dark.svg      # horizontal logo (blue gradient, light / dark)
  bellpoint-icon.svg                  # favicon / app icon (blue gradient on dark)
  bellpoint-og.jpg                    # 1200×630 social preview image (navy)
robots.txt
sitemap.xml
```

## Deploy

Publish the repo root to GitHub Pages (project site) → `https://0xshaikh.github.io/bellpoint/`.

When `bellpoint.in` / `bellpoint.app` are registered, point the domain here and update:
- the canonical URL in `index.html`
- the `og:url` / `twitter:image` / JSON-LD `url` fields
- the `FORM_ENDPOINT` in `static/app.js` to a real backend (the signup form currently shows an honest "service is being connected" message rather than a fake success).

## Signup form

`static/app.js` exposes `FORM_ENDPOINT`. It is empty by default: the form validates input, records consent and shows an honest "The signup service is being connected. Please email contact@bellpoint.in instead." message. Wire a real endpoint (email service or API) before launch — the brief requires no fake submission success. A hidden honeypot field (`website`) silently drops bot submissions.

---

© 2026 BellPoint. All rights reserved.
