# BellPoint

**Everything Connected. One Ecosystem.**

BellPoint is a technology platform being developed as a connected hospitality and commerce ecosystem — connecting businesses, customers, suppliers, manufacturers, distributors and service providers through one integrated platform.

> **Status: In Development / Planned.** Primary market: India, initial focus Bhiwandi, Maharashtra, with long-term pan-India and international expansion ambitions.

This is the corporate brand & ecosystem information website — it is **not** an ordering interface or a live product. It explains the vision, the four connected experiences, the industries served, the procurement marketplace, the proposed pricing model, the roadmap and the partnership pathways. No planned feature is presented as live; no partner, customer, statistic or revenue claim is invented.

## Stack

- Static HTML + CSS + vanilla JS (no build step)
- Fraunces (serif headlines) + Manrope (body) via Google Fonts
- **Premium enterprise design system**: light `#F7F6F2` / dark `#0E0D0A` surfaces, ink `#17150F`, amber accent `#E8940A`, subtle shadows, clean cards, strong typography
- SVG ecosystem illustration (hero) — one central platform node connecting Businesses, Customers, Suppliers, Manufacturers, Service Providers and Events & Catering
- Four connected experiences (Business / Customer / Supplier / Services) with honest status labels
- Full verticals: Restaurants & Cafés, Hotels (linen, amenities, housekeeping, equipment), Catering, Events & Weddings, Cloud Kitchens, Corporate & Institutional
- Procurement Marketplace (food, packaging, kitchen supplies, hotel supplies) + 9-step procurement workflow
- Custom-branded drinking water section (plastic PET bottle, YOUR BRAND placeholder — no real branding)
- Supplier verification & trust (₹199 registration fee, registered ≠ verified, trust labels)
- Proposed launch pricing (business registration, restaurant/caterer/event/hotel/supplier plans, marketplace commission)
- Revenue model, How BellPoint Works (4 workflows), 6-phase roadmap, partnerships, FAQ, honest early-access form, contact, professional footer
- SEO: semantic HTML, Open Graph + Twitter card metadata, JSON-LD Organization, sitemap.xml, robots.txt

## Structure

```
index.html          # full single-page site (all sections)
static/
  style.css         # design system (premium enterprise: light/dark, amber accent)
  app.js            # solutions + roadmap data, nav drawer, scroll reveal, FAQ, form
assets/
  bellpoint-mark.svg / -dark.svg      # logo mark (amber, light / dark)
  bellpoint-logo.svg / -dark.svg      # horizontal logo (amber, light / dark)
  bellpoint-icon.svg                  # favicon / app icon (amber on dark)
  bellpoint-og.jpg                    # 1200×630 social preview image
  custom-bottle.jpg                   # custom-branded water (plastic PET bottle on black table)
  hero-restaurant.jpg                 # hero imagery
  ecosystem-phone.jpg                 # ecosystem imagery
  solutions-chef.jpg                  # solutions imagery
  apps-phone-candle.jpg               # app launch imagery
robots.txt
sitemap.xml
```

## Deploy

Publish the repo root to GitHub Pages (project site) → `https://0xshaikh.github.io/bellpoint/`.

When `bellpoint.in` is configured for this site, update:
- the canonical URL in `index.html`
- the `og:url` / `twitter:image` / JSON-LD `url` fields
- the `FORM_ENDPOINT` in `static/app.js` to a real backend (the form currently shows an honest "backend not connected" message rather than a fake success)

## Signup form

`static/app.js` exposes `FORM_ENDPOINT`. It is empty by default: the form validates input, then shows an honest "submission is not available yet — please email contact@bellpoint.in" message. Wire a real endpoint (email service or API) before launch — the brief requires no fake submission success, server-side validation, spam protection, rate limiting and recorded consent.

---

© 2026 BellPoint. All rights reserved.
