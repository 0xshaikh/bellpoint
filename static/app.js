/* ===== BellPoint app.js =====
   Ember & Wick theme — premium dark/candlelit.
   Component system: card grids rendered from data arrays.
   Future BellPoint services/announcements = add an item to the array.
*/
(function () {
  'use strict';

  /* JS active — gate reveal animation behind this class (no JS = content visible) */
  document.documentElement.classList.add('js');

  /* ---------- Config ---------- */
  // Real backend endpoint for the Notify Me form (set when the backend is live).
  // MUST be a real endpoint; empty = honest "not connected" message (never a fake success).
  var FORM_ENDPOINT = ''; // e.g. 'https://example.com/subscribe.php' or '/subscribe'

  /* ---------- Lucide icon set (stroke = currentColor, 24x24) ---------- */
  var ICONS = {
    'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1" /> <rect width="7" height="5" x="14" y="3" rx="1" /> <rect width="7" height="9" x="14" y="12" rx="1" /> <rect width="7" height="5" x="3" y="16" rx="1" />',
    'receipt': '<path d="M12 17V7" /> <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /> <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />',
    'package': '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" />',
    'shopping-bag': '<path d="M16 10a4 4 0 0 1-8 0" /> <path d="M3.103 6.034h17.794" /> <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',
    'network': '<rect x="16" y="16" width="6" height="6" rx="1" /> <rect x="2" y="16" width="6" height="6" rx="1" /> <rect x="9" y="2" width="6" height="6" rx="1" /> <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /> <path d="M12 12V8" />',
    'message-circle': '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',
    'smartphone': '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /> <path d="M12 18h.01" />',
    'bar-chart-3': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="M18 17V9" /> <path d="M13 17V5" /> <path d="M8 17v-3" />',
    'building-2': '<path d="M10 12h4" /> <path d="M10 8h4" /> <path d="M14 21v-3a2 2 0 0 0-4 0v3" /> <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" /> <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />',
    'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',
    'link-2': '<path d="M9 17H7A5 5 0 0 1 7 7h2" /> <path d="M15 7h2a5 5 0 1 1 0 10h-2" /> <line x1="8" x2="16" y1="12" y2="12" />',
    'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />',
    'file-check': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="m9 15 2 2 4-4" />',
    'brain': '<path d="M12 18V5" /> <path d="M15 13a4.17 4.17 0 01-3-4 4.17 4.17 0 01-3 4" /> <path d="M17.707 6.294A3 3 0 1012 5a3 3 0 10-5.707 1.294" /> <path d="M17.996 5.125a4 4 0 012.526 5.77" /> <path d="M18 18a4 4 0 002-7.465" /> <path d="M19.967 17.482a4 4 0 11-7.967.517 4 4 0 11-7.967-.517" /> <path d="M6 18a4 4 0 01-2-7.465" /> <path d="M6.004 5.125a4 4 0 00-2.526 5.77" />',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <path d="M16 3.128a4 4 0 0 1 0 7.744" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <circle cx="9" cy="7" r="4" />',
    'trending-up': '<path d="M16 7h6v6" /> <path d="m22 7-8.5 8.5-5-5L2 17" />',
    'store': '<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" /> <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" /> <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />',
    'coffee': '<path d="M10 2v2" /> <path d="M14 2v2" /> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /> <path d="M6 2v2" />',
    'truck': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /> <path d="M15 18H9" /> <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /> <circle cx="17" cy="18" r="2" /> <circle cx="7" cy="18" r="2" />',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />',
    'target': '<circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="6" /> <circle cx="12" cy="12" r="2" />',
    'puzzle': '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />',
    'globe': '<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />',
    'zap': '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />',
    'mail': '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" />',
    'globe-2': '<path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" /> <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" /> <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" /> <circle cx="12" cy="12" r="10" />',
    'rocket': '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /> <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" /> <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" /> <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />',
    'flame': '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />',
    'circle-dot': '<circle cx="12" cy="12" r="1" /> <circle cx="12" cy="12" r="10" />',
    'arrow-right': '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />',
    'check': '<path d="M20 6 9 17l-5-5" />',
    'menu': '<path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" />',
    'x': '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',
    'bell': '<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
    'sparkles': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" />'};

  // lucide-style premium icons (thin line, consistent stroke)
  function icon(name, size) {
    var c = ICONS[name] || ICONS['circle-dot'];
    return '<svg viewBox="0 0 24 24" width="' + (size||22) + '" height="' + (size||22) + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + c + '</svg>';
  }

  /* ---------- Component data (i = lucide icon name) ---------- */
  var SOLUTIONS = [
    { i: 'layout-dashboard', t: 'Restaurant Management', d: 'Order, table, takeaway and multi-outlet operations in one place.' },
    { i: 'receipt', t: 'POS and Billing', d: 'Digital billing and point-of-sale workflows designed for speed.' },
    { i: 'package', t: 'Inventory Management', d: 'Track stock, ingredients, recipes and food costs with visibility.' },
    { i: 'shopping-bag', t: 'Procurement Marketplace', d: 'Sourcing and purchasing connected to suppliers and pricing.' },
    { i: 'network', t: 'Supplier Network', d: 'Discover and compare suppliers, manage purchase orders and deliveries.' },
    { i: 'message-circle', t: 'Customer Engagement', d: 'Profiles, loyalty, feedback and campaigns to keep customers close.' },
    { i: 'smartphone', t: 'Digital Ordering', d: 'Direct online ordering from participating businesses.' },
    { i: 'bar-chart-3', t: 'Business Analytics', d: 'Sales, expense and profitability insights across outlets.' },
    { i: 'building-2', t: 'Hotel and Hospitality Solutions', d: 'Planned capabilities for hotels, hospitality and guest experiences.' },
    { i: 'layers', t: 'Multi-Outlet Management', d: 'Operate several outlets from one connected platform.' }
  ];

  var WHY = [
    { i: 'link-2', t: 'Connected Workflows', d: 'Operations, procurement and engagement in one ecosystem instead of disconnected tools.' },
    { i: 'eye', t: 'Better Operational Visibility', d: 'See sales, stock, costs and performance clearly across the business.' },
    { i: 'file-check', t: 'Simplified Procurement', d: 'Sourcing, comparisons and purchase tracking designed to be straightforward.' },
    { i: 'brain', t: 'Smarter Business Decisions', d: 'Insights that help owners and managers act with more confidence.' },
    { i: 'users', t: 'Improved Customer Relationships', d: 'Loyalty, feedback and personalised engagement build lasting connection.' },
    { i: 'smartphone', t: 'More Convenient Digital Experiences', d: 'Ordering and discovery that feel simple for customers.' },
    { i: 'trending-up', t: 'A Scalable Ecosystem', d: 'Built to grow from a single outlet to broader hospitality and commerce.' }
  ];

  var WHO = [
    { i: 'store', t: 'Restaurants', d: 'Order, billing, inventory and customer tools designed for everyday restaurant operations.' },
    { i: 'coffee', t: 'Cafes and QSRs', d: 'Fast, simple ordering and billing workflows built for quick-service formats.' },
    { i: 'building-2', t: 'Hotels and Hospitality Businesses', d: 'Planned solutions for hospitality operations and guest experiences.' },
    { i: 'truck', t: 'Food Suppliers and Distributors', d: 'A connected procurement and supplier network for sourcing and delivery.' },
    { i: 'wrench', t: 'Business Service Providers', d: 'Technology and collaboration opportunities across the ecosystem.' },
    { i: 'users', t: 'Everyday Customers', d: 'Discovery, ordering, rewards and engagement through one experience.' }
  ];

  var ROADMAP = [
    { n: '1', t: 'Foundation', tag: 'Planned', items: ['BellPoint brand and platform foundation', 'Core restaurant management', 'POS and billing', 'QR menu and digital ordering', 'Inventory and order management'] },
    { n: '2', t: 'Business Ecosystem', tag: 'Planned', items: ['Supplier discovery', 'Procurement tools', 'Business analytics', 'Customer CRM', 'Loyalty and rewards'] },
    { n: '3', t: 'Connected Commerce', tag: 'In Development', items: ['Customer-facing platform', 'Wider business discovery', 'Direct ordering ecosystem', 'More payment and commerce integrations'] },
    { n: '4', t: 'Expansion', tag: 'Future Vision', items: ['Hotel and hospitality solutions', 'Multi-industry business services', 'Advanced AI capabilities', 'Broader geographical expansion'] }
  ];

  /* ---------- Render helpers ---------- */
  function el(id) { return document.getElementById(id); }

  function renderGrid(id, items, fn) {
    var host = el(id);
    if (!host) return;
    host.innerHTML = items.map(fn).join('');
  }

  function cardHTML(x) {
    return '<article class="card reveal">' +
      '<div class="card-ico">' + icon(x.i) + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<p>' + x.d + '</p>' +
      '</article>';
  }

  renderGrid('solutionsGrid', SOLUTIONS, function (x) {
    return '<article class="card reveal">' +
      '<div class="card-ico">' + icon(x.i) + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<p>' + x.d + '</p>' +
      '<span class="plan">Planned Feature</span>' +
      '</article>';
  });

  renderGrid('whyGrid', WHY, cardHTML);
  renderGrid('whoGrid', WHO, cardHTML);

  renderGrid('roadmapGrid', ROADMAP, function (x) {
    var lis = x.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
    return '<article class="phase reveal">' +
      '<div class="phase-num">' + x.n + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<span class="phase-tag">' + x.tag + '</span>' +
      '<ul>' + lis + '</ul>' +
      '</article>';
  });

  /* ---------- Candlelight cursor glow (Effect 1: spring-lagged amber light) ---------- */
  var glow = document.createElement('div');
  glow.className = 'candle-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);
  var gx = window.innerWidth / 2, gy = window.innerHeight * 0.3, tx = gx, ty = gy;
  var coarse = window.matchMedia('(pointer: coarse)').matches;
  if (!coarse) {
    window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      gx += (tx - gx) * 0.09; gy += (ty - gy) * 0.09;
      glow.style.background = 'radial-gradient(420px circle at ' + gx.toFixed(1) + 'px ' + gy.toFixed(1) + 'px, hsla(34,88%,58%,0.14), transparent 70%)';
      requestAnimationFrame(loop);
    })();
  }
  // touch: glow sits fixed near the top centre of the hero and flickers (CSS animation)

  /* ---------- Nav: transparent -> blurred bg after 80px scroll ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    function onScroll() { if (window.scrollY > 80) nav.classList.add('scrolled'); else nav.classList.remove('scrolled'); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Nav (mobile drawer) ---------- */
  var toggle = el('navToggle'), drawer = el('drawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      var open = !drawer.hidden;
      drawer.hidden = open;
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.classList.toggle('open', !open);
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { drawer.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.classList.remove('open'); }
    });
  }

  /* ---------- Hero entrance: fade + blur in (Ember & Wick Animation) ---------- */
  var heroEls = document.querySelectorAll('.hero-reveal');
  function revealHero() { for (var hi = 0; hi < heroEls.length; hi++) heroEls[hi].classList.add('in'); }
  // reveal on load, with a hard fail-safe so the hero is NEVER left hidden
  if (document.readyState === 'complete') { setTimeout(revealHero, 60); }
  else { window.addEventListener('load', function () { setTimeout(revealHero, 60); }); }
  setTimeout(revealHero, 1200);

  /* ---------- Scroll reveal (fail-safe: IO + in-viewport + scroll fallback) ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  // stagger grid children (Ember & Wick: cards fade up with 0.1s stagger)
  revealEls.forEach(function (r) {
    if (r.classList.contains('statement')) return;
    var parent = r.parentElement;
    if (!parent) return;
    var sibs = parent.querySelectorAll(':scope > .reveal');
    var idx = Array.prototype.indexOf.call(sibs, r);
    if (idx > 0) r.style.transitionDelay = (Math.min(idx, 6) * 0.1) + 's';
  });

  // brand statement: split into characters for staggered fade-in (0.02s)
  var stmt = document.querySelector('.statement');
  if (stmt) {
    var stext = stmt.textContent.trim();
    stmt.textContent = '';
    var frag = document.createDocumentFragment();
    for (var si = 0; si < stext.length; si++) {
      var ch = stext[si];
      if (ch === ' ') { frag.appendChild(document.createTextNode(' ')); continue; }
      var sc = document.createElement('span');
      sc.className = 'q-char';
      sc.textContent = ch;
      sc.style.transitionDelay = (si * 0.02) + 's';
      frag.appendChild(sc);
    }
    stmt.appendChild(frag);
  }

  function revealInViewport() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (r) {
      if (r.classList.contains('revealed')) return;
      var rect = r.getBoundingClientRect();
      if (rect.top < vh * 0.92 && rect.bottom > 0) r.classList.add('revealed');
    });
  }
  revealInViewport();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('revealed'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (r) { io.observe(r); });
  }
  window.addEventListener('scroll', revealInViewport, { passive: true });
  window.addEventListener('resize', revealInViewport, { passive: true });
  setTimeout(function () { revealEls.forEach(function (r) { r.classList.add('revealed'); }); }, 2500);

  /* ---------- Hero ecosystem animation (connected nodes, warm amber) ---------- */
  var canvas = el('ecoCanvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, nodes = [], hub = { x: 0.5, y: 0.5, r: 26 };
    var NODE_LABELS = ['Customers', 'Restaurants', 'Suppliers', 'Hotels', 'Services'];
    var AMBER = '242,160,54', GOLD = '255,196,107';

    function resize() {
      var rect = canvas.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width = W * DPR; canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      buildNodes();
    }

    function buildNodes() {
      nodes = [];
      var n = 9;
      for (var k = 0; k < n; k++) {
        var ang = (k / n) * Math.PI * 2 - Math.PI / 2;
        var rad = Math.min(W, H) * (0.30 + (k % 3) * 0.06);
        nodes.push({
          x: W / 2 + Math.cos(ang) * rad, y: H / 2 + Math.sin(ang) * rad,
          bx: W / 2 + Math.cos(ang) * rad, by: H / 2 + Math.sin(ang) * rad,
          r: 7 + (k % 3) * 2, ph: Math.random() * Math.PI * 2,
          label: NODE_LABELS[k % NODE_LABELS.length], gold: k % 2 === 1
        });
      }
    }

    function line(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }

    function draw(t) {
      var time = t * 0.001;
      ctx.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2;
      for (var i = 0; i < nodes.length; i++) {
        var nd = nodes[i];
        var pulse = 0.22 + 0.18 * Math.sin(time * 1.5 + nd.ph);
        ctx.strokeStyle = nd.gold ? 'rgba(' + GOLD + ',' + pulse + ')' : 'rgba(' + AMBER + ',' + pulse + ')';
        ctx.lineWidth = 1.4;
        line(cx, cy, nd.x, nd.y);
      }
      var hubPulse = 0.10 + 0.05 * Math.sin(time * 2);
      var hubGrad = ctx.createLinearGradient(cx - 30, cy - 30, cx + 30, cy + 30);
      hubGrad.addColorStop(0, '#F2A036'); hubGrad.addColorStop(1, '#FFC46B');
      ctx.beginPath(); ctx.arc(cx, cy, hub.r + 16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + AMBER + ',' + hubPulse + ')'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, hub.r, 0, Math.PI * 2);
      ctx.fillStyle = hubGrad; ctx.fill();
      ctx.fillStyle = '#17130C'; ctx.font = '500 12px Manrope, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('BP', cx, cy);

      for (var j = 0; j < nodes.length; j++) {
        var nd2 = nodes[j];
        var drift = Math.sin(time * 0.7 + nd2.ph) * 4;
        nd2.x = nd2.bx + drift; nd2.y = nd2.by + Math.cos(time * 0.6 + nd2.ph) * 4;
        ctx.beginPath(); ctx.arc(nd2.x, nd2.y, nd2.r, 0, Math.PI * 2);
        ctx.fillStyle = nd2.gold ? '#FFC46B' : '#F2A036';
        ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = '#A19487'; ctx.font = '400 9px Manrope, sans-serif';
        ctx.fillText(nd2.label, nd2.x, nd2.y + nd2.r + 12);
      }
    }

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.addEventListener('resize', resize);
    resize();
    if (reduced) { draw(0); }
    else { requestAnimationFrame(function loop(t) { draw(t); requestAnimationFrame(loop); }); }
  }

  /* ---------- Form (Notify Me) ---------- */
  var form = el('signupForm');
  if (form) {
    var msg = el('formMsg'), btn = el('signupBtn');
    function setMsg(text, ok) { if (msg) { msg.textContent = text; msg.className = 'form-msg ' + (ok ? 'ok' : 'err'); } }
    function markInvalid(input, bad) { if (input) input.classList.toggle('invalid', bad); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = el('fwebsite');
      if (hp && hp.value) return;
      var name = el('fname'), email = el('femail'), biz = el('fbiz'), user = el('fuser'), consent = el('fconsent');
      var bad = false;
      if (!name.value.trim()) { markInvalid(name, true); bad = true; } else markInvalid(name, false);
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email.value.trim())) { markInvalid(email, true); bad = true; } else markInvalid(email, false);
      if (!user.value) { markInvalid(user, true); bad = true; } else markInvalid(user, false);
      if (!consent.checked) { setMsg('Please accept the privacy consent to continue.', false); return; }
      if (bad) { setMsg('Please complete the required fields correctly.', false); return; }

      if (!FORM_ENDPOINT) {
        setMsg('Submission is not available yet — the signup backend is being connected. Please email contact@bellpoint.in instead.', false);
        return;
      }

      btn.disabled = true; btn.textContent = 'Submitting…';
      var payload = { name: name.value.trim(), email: email.value.trim(), business: biz.value.trim(), user_type: user.value };
      fetch(FORM_ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      }).then(function (r) { if (!r.ok) throw new Error('Bad status ' + r.status); return r.json(); })
        .then(function (res) {
          if (res && res.success) { setMsg('Thank you! You are on the early interest list. We will keep you posted.', true); form.reset(); }
          else { setMsg('Something went wrong on our side. Please try again or email contact@bellpoint.in.', false); }
        }).catch(function () { setMsg('Could not reach the signup service. Please try again or email contact@bellpoint.in.', false); })
        .finally(function () { btn.disabled = false; btn.textContent = 'Notify Me'; });
    });
  }

})();
