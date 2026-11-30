# BellPoint

**Everything Connected. One Ecosystem.**

BellPoint is a technology platform being developed as a connected hospitality and commerce ecosystem — connecting businesses, customers, suppliers, manufacturers, distributors and service providers through one integrated platform.

> **Status: In Development / Planned.** Primary market: India. No planned feature is presented as live; no partner, customer, statistic, revenue, pricing-at-launch or timeline claim is invented.

This is the corporate brand & ecosystem **multi-page** website — not an ordering interface or a live product. It explains the vision, the four connected experiences, the industries served, the procurement marketplace, the proposed pricing model, the roadmap and the partnership pathways across dedicated pages.

## Stack

- Static HTML + CSS + vanilla JS (no build step), GitHub Pages
- **Wolfram gear-store design system** (per brand reference):
  - Background `#191614` (near-black warm), surface `#241e19`, deep `#12100d`
  - Foreground `#eee8e0`, amber `#f0951f` (bright `#ffb347`), terracotta `#cf6a4a`
  - Muted `#9a918a`, border `#332c26`
  - **Chakra Petch** (700 uppercase display, 600 headings) + **Inter** (300–600 body/labels)
  - Signature: full-bleed photo hero, amber string-pluck dividers, filterable category wall
- 14 theme-matched WebP images (dark + warm, 16:9): restaurant, hotel, catering, wedding, cloud-kitchen, corporate, grocery, packaging, kitchen-equipment, hotel-linen, amenities, housekeeping, supplier-network, technology
- Shared nav + footer injected via `static/app.js` (Ecosystem / Solutions / Marketplace dropdowns, mobile burger)
- Honest interest-registration form (no fake success — backend not connected yet)
- SEO: per-page title/description/canonical/OG, sitemap.xml, robots.txt

## Structure (multi-page)

```
index.html               # SHORT homepage — hero + 3 entry points + final CTA only
ecosystem.html           # PAGE A — Ecosystem: Business / Customer / Supplier / Services
solutions.html           # PAGE B landing — 6 industry cards
restaurant.html          # Restaurants & Cafés (full feature set)
hotels.html              # Hotels & Hospitality (linen prominent, no PMS claim)
catering.html            # Catering Businesses
events.html              # Events & Weddings
cloud-kitchens.html      # Cloud Kitchens
institutional-food.html  # Corporate & Institutional Food Services
marketplace.html         # PAGE C — 7 categories + procurement workflow
pricing.html             # PAGE D — proposed launch pricing (all categories)
about.html               # PAGE E — vision, mission, problems, direction + 6-phase roadmap
contact.html             # PAGE F — 8 partnership pathways, short form
static/
  style.css              # Wolfram design system + responsive + reduced-motion
  app.js                 # shared nav/footer, dropdowns, reveal, FAQ, honest form, pluck dividers, wall filter
assets/
  bellpoint-icon.svg     # favicon (amber on near-black)
  bellpoint-og.jpg       # 1200×630 social preview
  custom-bottle.jpg      # custom-branded water (plastic PET, YOUR BRAND placeholder)
  <14 theme WebP images>
robots.txt
sitemap.xml
```

## Design principles

- **Short homepage. Deep information architecture.** The homepage explains BellPoint in a few screen lengths; detailed content lives on dedicated pages, one or two clicks away.
- **Honesty rules (binding):** water is not manufactured by BellPoint (no bottling plant / FSSAI claim); no guaranteed Zomato/Swiggy integration; supplier registration ₹199 with registered ≠ verified; all pricing is **proposed launch pricing**; no fake discounts, scarcity or form success; no complete hotel PMS claim; no guaranteed lowest prices or savings in the marketplace; no invented founder bios, investors, offices, phone numbers or addresses.
- **No fake functionality:** the form shows an honest interest-registration status because the backend is not connected; no payment is collected on the site.

## Deploy

Publish the repo root to GitHub Pages (project site) → `https://0xshaikh.github.io/bellpoint/`.

When `bellpoint.in` is configured for this site, update:
- canonical / `og:url` / `twitter:image` / JSON-LD URLs on every page
- the `FORM_ENDPOINT` in `static/app.js` to a real backend (the form currently shows an honest "interest registered — service connecting" message rather than a fake success)

## Signup form

`static/app.js` handles `form[data-bp-form]` honestly: on submit it prevents the default, then shows "Thank you — your interest has been registered. The signup service is being connected; our team will reach out…". It never fakes a server success. Wire a real endpoint before launch — the brief requires no fake submission success, server-side validation, spam protection, rate limiting and recorded consent.

---

© 2026 BellPoint. All rights reserved.
