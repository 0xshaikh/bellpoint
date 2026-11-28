# BellPoint

**One Connected Ecosystem for Businesses and Customers.**

BellPoint is an upcoming technology platform designed to connect customers, restaurants, hotels, suppliers and service providers through one integrated digital ecosystem.

> **Status: Coming Soon.** Primary market: India, with long-term international expansion ambitions.

This is the corporate brand & ecosystem information website — it is **not** an ordering interface. It explains the vision, planned services, roadmap and upcoming applications.

## Stack

- Static HTML + CSS + vanilla JS (no build step)
- Inter (Google Fonts), inline SVG logo set, canvas-based hero ecosystem animation
- Mobile-first responsive design
- SEO: semantic HTML, Open Graph + Twitter card metadata, JSON-LD Organization, sitemap.xml, robots.txt

## Structure

```
index.html          # full single-page site
static/
  style.css         # design system (navy/blue/cyan palette)
  app.js            # nav drawer, hero canvas, scroll reveal, form
assets/
  bellpoint-mark.svg / -dark.svg      # logo mark (light / dark)
  bellpoint-logo.svg / -dark.svg      # horizontal logo (light / dark)
  bellpoint-icon.svg                  # favicon / app icon
  bellpoint-og.jpg                    # 1200×630 social preview image
robots.txt
sitemap.xml
```

## Deploy

Publish the repo root to GitHub Pages (project site) → `https://0xshaikh.github.io/bellpoint/`.

When `bellpoint.in` / `bellpoint.app` are registered, point the domain here and update:
- the canonical URL in `index.html`
- the `og:url` / `twitter:image` / JSON-LD `url` fields
- the `FORM_ENDPOINT` in `static/app.js` to a real backend (the signup form currently shows an honest "backend not connected" message rather than a fake success).

## Signup form

`static/app.js` exposes `FORM_ENDPOINT`. It is empty by default: the form validates input, then shows an honest "submission is not available yet" message. Wire a real endpoint (email service or API) before launch — the brief requires no fake submission success.

---

© 2026 BellPoint. All rights reserved.
