/* ===== BellPoint app.js =====
   Global technology company theme — Deep Navy / Electric Blue.
   Component system: card grids rendered from data arrays.
   Future services/announcements = add an item to the array.
*/
(function () {
  'use strict';

  /* JS active — gate reveal animation behind this class (no JS = content visible) */
  document.documentElement.classList.add('js');

  /* ---------- Config ---------- */
  // Real backend endpoint for the Get Early Access form (set when the backend is live).
  // MUST be a real endpoint; empty = honest "not connected" message (never a fake success).
  var FORM_ENDPOINT = ''; // e.g. '/subscribe' or 'https://api.example.com/subscribe'

  var ICONS = {
    'activity': '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />',
    'arrow-right': '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />',
    'bar-chart-3': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="M18 17V9" /> <path d="M13 17V5" /> <path d="M8 17v-3" />',
    'bell': '<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
    'boxes': '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />   <path d="m7 16.5-4.74-2.85" />   <path d="m7 16.5 5-3" />   <path d="M7 16.5v5.17" />   <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />   <path d="m17 16.5-5-3" />   <path d="m17 16.5 4.74-2.85" />   <path d="M17 16.5v5.17" />   <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />   <path d="M12 8 7.26 5.15" />   <path d="m12 8 4.74-2.85" />   <path d="M12 13.5V8" />',
    'brain': '<path d="M12 18V5" /> <path d="M15 13a4.17 4.17 0 01-3-4 4.17 4.17 0 01-3 4" /> <path d="M17.707 6.294A3 3 0 1012 5a3 3 0 10-5.707 1.294" /> <path d="M17.996 5.125a4 4 0 012.526 5.77" /> <path d="M18 18a4 4 0 002-7.465" /> <path d="M19.967 17.482a4 4 0 11-7.967.517 4 4 0 11-7.967-.517" /> <path d="M6 18a4 4 0 01-2-7.465" /> <path d="M6.004 5.125a4 4 0 00-2.526 5.77" />',
    'building': '<path d="M12 10h.01" />   <path d="M12 14h.01" />   <path d="M12 6h.01" />   <path d="M16 10h.01" />   <path d="M16 14h.01" />   <path d="M16 6h.01" />   <path d="M8 10h.01" />   <path d="M8 14h.01" />   <path d="M8 6h.01" />   <path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />   <rect x="4" y="2" width="16" height="20" rx="2" />',
    'building-2': '<path d="M10 12h4" /> <path d="M10 8h4" /> <path d="M14 21v-3a2 2 0 0 0-4 0v3" /> <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" /> <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />',
    'check': '<path d="M20 6 9 17l-5-5" />',
    'chevron-right': '<path d="m9 18 6-6-6-6" />',
    'circle-dot': '<circle cx="12" cy="12" r="1" /> <circle cx="12" cy="12" r="10" />',
    'coffee': '<path d="M10 2v2" /> <path d="M14 2v2" /> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /> <path d="M6 2v2" />',
    'cpu': '<path d="M12 20v2" />   <path d="M12 2v2" />   <path d="M17 20v2" />   <path d="M17 2v2" />   <path d="M2 12h2" />   <path d="M2 17h2" />   <path d="M2 7h2" />   <path d="M20 12h2" />   <path d="M20 17h2" />   <path d="M20 7h2" />   <path d="M7 20v2" />   <path d="M7 2v2" />   <rect x="4" y="4" width="16" height="16" rx="2" />   <rect x="8" y="8" width="8" height="8" rx="1" />',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3" />   <path d="M3 5V19A9 3 0 0 0 21 19V5" />   <path d="M3 12A9 3 0 0 0 21 12" />',
    'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />',
    'file-check': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="m9 15 2 2 4-4" />',
    'flame': '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />',
    'git-branch': '<path d="M15 6a9 9 0 0 0-9 9V3" />   <circle cx="18" cy="6" r="3" />   <circle cx="6" cy="18" r="3" />',
    'globe': '<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />',
    'globe-2': '<path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" /> <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" /> <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" /> <circle cx="12" cy="12" r="10" />',
    'handshake': '<path d="m11 17 2 2a1 1 0 1 0 3-3" />   <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />   <path d="m21 3 1 11h-2" />   <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />   <path d="M3 4h8" />',
    'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',
    'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1" /> <rect width="7" height="5" x="14" y="3" rx="1" /> <rect width="7" height="9" x="14" y="12" rx="1" /> <rect width="7" height="5" x="3" y="16" rx="1" />',
    'line-chart': '<path d="M3 3v16a2 2 0 0 0 2 2h16" />   <path d="m19 9-5 5-4-4-3 3" />',
    'link-2': '<path d="M9 17H7A5 5 0 0 1 7 7h2" /> <path d="M15 7h2a5 5 0 1 1 0 10h-2" /> <line x1="8" x2="16" y1="12" y2="12" />',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" />   <path d="M7 11V7a5 5 0 0 1 10 0v4" />',
    'mail': '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" />',
    'menu': '<path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" />',
    'message-circle': '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',
    'network': '<rect x="16" y="16" width="6" height="6" rx="1" /> <rect x="2" y="16" width="6" height="6" rx="1" /> <rect x="9" y="2" width="6" height="6" rx="1" /> <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /> <path d="M12 12V8" />',
    'package': '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" />',
    'pie-chart': '<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />   <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />',
    'puzzle': '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />',
    'receipt': '<path d="M12 17V7" /> <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /> <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />',
    'rocket': '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /> <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" /> <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" /> <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />',
    'scale': '<path d="M12 3v18" />   <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />   <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />   <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />   <path d="M7 21h10" />',
    'settings-2': '<path d="M14 17H5" />   <path d="M19 7h-9" />   <circle cx="17" cy="17" r="3" />   <circle cx="7" cy="7" r="3" />',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />',
    'shopping-bag': '<path d="M16 10a4 4 0 0 1-8 0" /> <path d="M3.103 6.034h17.794" /> <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',
    'smartphone': '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /> <path d="M12 18h.01" />',
    'sparkles': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" />',
    'store': '<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" /> <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" /> <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />',
    'target': '<circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="6" /> <circle cx="12" cy="12" r="2" />',
    'trending-up': '<path d="M16 7h6v6" /> <path d="m22 7-8.5 8.5-5-5L2 17" />',
    'truck': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /> <path d="M15 18H9" /> <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /> <circle cx="17" cy="18" r="2" /> <circle cx="7" cy="18" r="2" />',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <path d="M16 3.128a4 4 0 0 1 0 7.744" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <circle cx="9" cy="7" r="4" />',
    'users-round': '<path d="M18 21a8 8 0 0 0-16 0" />   <circle cx="10" cy="8" r="5" />   <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />',
    'x': '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',
    'zap': '<path d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" />',
  };

  // lucide-style premium icons (thin line, consistent stroke)
  function icon(name, size) {
    var c = ICONS[name] || ICONS['circle-dot'] || '';
    return '<svg viewBox="0 0 24 24" width="' + (size||21) + '" height="' + (size||21) + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + c + '</svg>';
  }

  /* ---------- Component data (i = lucide icon name) ---------- */
  // Mission: each solution states the problem, intended solution, practical benefit
  // and the relevant BellPoint experience. No empty marketing, no guaranteed results.
  var SOLUTIONS = [
    { i: 'layout-dashboard', t: 'Restaurant Management', p: 'Restaurant operations run across separate tools and screens.', s: 'One connected workspace for orders, tables, takeaway and outlets.', b: 'Less time switching systems, clearer daily operations.', e: 'BellPoint Business' },
    { i: 'receipt', t: 'Business Operations', p: 'Billing, orders and staff tasks lack a single source of truth.', s: 'Integrated billing, order management and role-based workflows.', b: 'Simpler, more consistent day-to-day running.', e: 'BellPoint Business' },
    { i: 'package', t: 'Inventory and Cost Control', p: 'Food cost and waste are hard to see and control.', s: 'Inventory tracking, recipe costing, waste tracking and stock alerts.', b: 'Better visibility into cost and usage.', e: 'BellPoint Business' },
    { i: 'network', t: 'Procurement and Supplier Connections', p: 'Sourcing and purchasing are fragmented across channels.', s: 'Supplier discovery, purchase orders and procurement workflows.', b: 'A more connected, transparent sourcing process.', e: 'BellPoint Business · Supplier Network' },
    { i: 'users', t: 'Customer Engagement', p: 'Businesses struggle to keep customers coming back.', s: 'Profiles, loyalty, offers and preferences in one place.', b: 'Stronger, longer-lasting customer relationships.', e: 'BellPoint Business · Customer' },
    { i: 'bar-chart-3', t: 'Business Intelligence', p: 'Decisions are made without clear, connected data.', s: 'Reporting and analytics across sales, cost and performance.', b: 'More confident, informed decisions.', e: 'BellPoint Business' },
    { i: 'smartphone', t: 'Digital Ordering and Commerce', p: 'Customers juggle menus, calls and third-party apps.', s: 'Direct ordering channels and a connected customer experience.', b: 'A simpler way for customers to order and connect.', e: 'BellPoint Customer' },
    { i: 'building-2', t: 'Hospitality Technology', p: 'Hotels and hospitality run on disconnected systems.', s: 'Planned capabilities for hospitality operations and guest experience.', b: 'A foundation for broader hospitality technology.', e: 'BellPoint Business' }
  ];

  var WHY = [
    { i: 'link-2', t: 'Connected Workflows', d: 'Operations, procurement and engagement in one ecosystem instead of disconnected tools.' },
    { i: 'target', t: 'Business-First Technology', d: 'Designed around the practical, real needs of businesses — not trends.' },
    { i: 'users', t: 'Customer-Focused Experiences', d: 'Discovery, ordering and rewards built to feel simple and useful.' },
    { i: 'eye', t: 'Better Operational Visibility', d: 'See sales, stock, costs and performance clearly across the business.' },
    { i: 'file-check', t: 'Simplified Procurement Connections', d: 'Sourcing, comparisons and purchase tracking designed to be straightforward.' },
    { i: 'trending-up', t: 'Scalable Architecture', d: 'Built to grow from a single outlet to broader hospitality and commerce.' },
    { i: 'layers', t: 'Integrated Ecosystem Thinking', d: 'One relationship between businesses, customers and suppliers.' }
  ];

  var TECHNOLOGY = [
    { i: 'globe', t: 'Integrated Digital Experiences', d: 'Businesses, customers and suppliers connected through one experience.' },
    { i: 'cpu', t: 'Scalable Platform Architecture', d: 'Designed to grow in stages from a single outlet to an ecosystem.' },
    { i: 'pie-chart', t: 'Data-Informed Business Insights', d: 'Practical reporting that supports better operating decisions.' },
    { i: 'zap', t: 'Automation Opportunities', d: 'Automating repetitive workflows to free up operator time.' },
    { i: 'sparkles', t: 'AI-Assisted Insights', d: 'Intelligent assistance as a future possibility — not a current claim.' },
    { i: 'shield', t: 'Security and Privacy by Design', d: 'Data handling and privacy considered from the start.' },
    { i: 'git-branch', t: 'API and Integration Readiness', d: 'Built to integrate with other systems where it makes sense.' }
  ];

  var ROADMAP = [
    { n: '1', t: 'Foundation', tag: 'Planned', items: ['Core restaurant business workflows', 'Initial business onboarding', 'Essential customer experience', 'Foundational platform infrastructure'] },
    { n: '2', t: 'Connected Operations', tag: 'Planned', items: ['Inventory and cost visibility', 'Procurement workflows', 'Supplier connections', 'Customer engagement improvements'] },
    { n: '3', t: 'Ecosystem Expansion', tag: 'In Development', items: ['Multi-location business capabilities', 'Broader integrations', 'Advanced reporting', 'Expanded customer and supplier experiences'] },
    { n: '4', t: 'Long-Term Vision', tag: 'Future Vision', items: ['Broader hospitality technology', 'Intelligent business assistance', 'Wider commerce connections', 'International expansion possibilities'] }
  ];

  /* ---------- Render helpers ---------- */
  function el(id) { return document.getElementById(id); }
  function renderGrid(id, items, fn) {
    var host = el(id); if (!host) return; host.innerHTML = items.map(fn).join('');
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
      '<p><strong class="problem">Problem:</strong> ' + x.p + '</p>' +
      '<p><strong class="problem">Intended solution:</strong> ' + x.s + '</p>' +
      '<p><strong class="problem">Benefit:</strong> ' + x.b + '</p>' +
      '<p class="exp">Relevant: ' + x.e + '</p>' +
      '<span class="plan">Planned</span>' +
      '</article>';
  });

  renderGrid('whyGrid', WHY, cardHTML);
  renderGrid('techGrid', TECHNOLOGY, cardHTML);
  renderGrid('roadmapGrid', ROADMAP, function (x) {
    var lis = x.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
    var tagCls = x.tag === 'Planned' ? '' : (x.tag === 'In Development' ? ' dev' : ' future');
    return '<article class="phase reveal">' +
      '<div class="phase-num">' + x.n + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<span class="phase-tag' + tagCls + '">' + x.tag + '</span>' +
      '<ul>' + lis + '</ul>' +
      '</article>';
  });

  function renderChips(id, items, future) {
    var host = el(id); if (!host) return;
    host.innerHTML = items.map(function (c) {
      return '<span class="chip' + (future ? ' future' : '') + '">' + c + '</span>';
    }).join('');
  }
  renderChips('indInitial', ['Restaurants','Cafes','Food outlets','Hotels','Hospitality businesses'], false);
  renderChips('indFuture', ['Hospitality groups','Multi-location businesses','Suppliers and distributors','Related local commerce businesses'], true);

  /* ---------- Nav: transparent -> blurred bg after 72px scroll + active section ---------- */
  var nav = document.querySelector('.nav');
  var sections = ['about','ecosystem','solutions','industries','why','technology','roadmap','contact'];
  var navLinks = document.querySelectorAll('.nav-links a');
  function setActive(id) {
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + id);
    });
  }
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 72);
    var pos = window.scrollY + 120, current = '';
    sections.forEach(function (id) {
      var sec = el(id);
      if (sec && sec.offsetTop <= pos) current = id;
    });
    setActive(current || 'top'); // default to Home at the very top
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile drawer ---------- */
  var toggle = el('navToggle'), drawer = el('drawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      var open = !drawer.hidden;
      drawer.hidden = open;
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.classList.toggle('open', !open);
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { drawer.hidden = true; toggle.setAttribute('aria-expanded','false'); toggle.classList.remove('open'); }
    });
  }

  /* ---------- Hero entrance (rAF-independent + hard fail-safe) ---------- */
  var heroEls = document.querySelectorAll('.hero-reveal');
  function revealHero() { for (var hi = 0; hi < heroEls.length; hi++) heroEls[hi].classList.add('in'); }
  if (document.readyState === 'complete') { setTimeout(revealHero, 60); }
  else { window.addEventListener('load', function () { setTimeout(revealHero, 60); }); }
  setTimeout(revealHero, 1200);

  /* ---------- Scroll reveal (fail-safe: IO + in-viewport + scroll fallback) ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  revealEls.forEach(function (r) {
    var parent = r.parentElement; if (!parent) return;
    var sibs = parent.querySelectorAll(':scope > .reveal');
    var idx = Array.prototype.indexOf.call(sibs, r);
    if (idx > 0) r.style.transitionDelay = (Math.min(idx, 6) * 0.08) + 's';
  });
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

  /* ---------- Get Early Access form (honest: no fake success) ---------- */
  var form = el('signupForm');
  if (form) {
    var msg = el('formMsg'), btn = el('signupBtn');
    function setMsg(text, ok) { if (msg) { msg.textContent = text; msg.className = 'form-msg ' + (ok ? 'ok' : 'err'); } }
    function markInvalid(input, bad) { if (input) input.classList.toggle('invalid', bad); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = el('fwebsite');
      if (hp && hp.value) return; // honeypot: bots silently dropped
      var name = el('fname'), email = el('femail'), biz = el('fbiz'), user = el('fuser'), consent = el('fconsent');
      var bad = false;
      if (!name.value.trim()) { markInvalid(name, true); bad = true; } else markInvalid(name, false);
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email.value.trim())) { markInvalid(email, true); bad = true; } else markInvalid(email, false);
      if (!user.value) { markInvalid(user, true); bad = true; } else markInvalid(user, false);
      if (!consent.checked) { setMsg('Please accept the privacy consent to continue.', false); return; }
      if (bad) { setMsg('Please complete the required fields correctly.', false); return; }

      if (!FORM_ENDPOINT) {
        setMsg('The signup service is being connected. Please email contact@bellpoint.in instead.', false);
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
