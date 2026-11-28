# BellPoint

**One Connected Ecosystem for Businesses and Customers.**

BellPoint is an upcoming technology platform designed to connect customers, restaurants, hotels, suppliers and service providers through one integrated digital ecosystem.

> **Status: Coming Soon.** Primary market: India, with long-term international expansion ambitions.

This is the corporate brand & ecosystem information website — it is **not** an ordering interface. It explains the vision, planned services, roadmap and upcoming applications.

## Stack

- Static HTML + CSS + vanilla JS (no build step)
- Fraunces (serif headlines) + Manrope (body) via Google Fonts
- **Ember & Wick dark design system**: warm near-black `#0F0C08`, candlelit cream `#ECE3D5`, flame amber `#F2A036`, candlelight cursor glow, flicker effect, lucide-style line icons
- Signature Ember & Wick elements: hero fade+blur-in entrance, 0.1s card reveal stagger, giant italic brand statement (char-by-char fade), footer giant italic wordmark at 14vw / 6% opacity
- Canvas-based hero ecosystem animation (connected amber nodes)
- Mobile-first responsive design, independent mobile drawer
- SEO: semantic HTML, Open Graph + Twitter card metadata, JSON-LD Organization, sitemap.xml, robots.txt

## Structure

```
index.html          # full single-page site
static/
  style.css         # design system (Ember & Wick dark: amber/cream/near-black)
  app.js            # nav drawer, candlelight glow, scroll reveal, form
assets/
  bellpoint-mark.svg / -dark.svg      # logo mark (amber, light / dark)
  bellpoint-logo.svg / -dark.svg      # horizontal logo (amber, light / dark)
  bellpoint-icon.svg                  # favicon / app icon (amber on dark)
  bellpoint-og.jpg                    # 1200×630 social preview image (dark theme)
  hero-restaurant.jpg                 # hero background (warm candlelit restaurant, amber)
  ecosystem-phone.jpg                 # ecosystem section (hand + phone, warm)
  solutions-chef.jpg                  # solutions section (chef counter, warm)
  apps-phone-candle.jpg               # app launch section (phone + candle, warm)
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
