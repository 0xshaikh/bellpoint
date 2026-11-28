/* ===== BellPoint app.js =====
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

  /* ---------- Component data ---------- */
  var SOLUTIONS = [
    { i: '🍽', t: 'Restaurant Management', d: 'Order, table, takeaway and multi-outlet operations in one place.' },
    { i: '💳', t: 'POS and Billing', d: 'Digital billing and point-of-sale workflows designed for speed.' },
    { i: '📦', t: 'Inventory Management', d: 'Track stock, ingredients, recipes and food costs with visibility.' },
    { i: '🛒', t: 'Procurement Marketplace', d: 'Sourcing and purchasing connected to suppliers and pricing.' },
    { i: '🔗', t: 'Supplier Network', d: 'Discover and compare suppliers, manage purchase orders and deliveries.' },
    { i: '💬', t: 'Customer Engagement', d: 'Profiles, loyalty, feedback and campaigns to keep customers close.' },
    { i: '🛎', t: 'Digital Ordering', d: 'Direct online ordering from participating businesses.' },
    { i: '📊', t: 'Business Analytics', d: 'Sales, expense and profitability insights across outlets.' },
    { i: '🏨', t: 'Hotel and Hospitality Solutions', d: 'Planned capabilities for hotels, hospitality and guest experiences.' },
    { i: '🏢', t: 'Multi-Outlet Management', d: 'Operate several outlets from one connected platform.' }
  ];

  var WHY = [
    { i: '🔗', t: 'Connected Workflows', d: 'Operations, procurement and engagement in one ecosystem instead of disconnected tools.' },
    { i: '👁', t: 'Better Operational Visibility', d: 'See sales, stock, costs and performance clearly across the business.' },
    { i: '📉', t: 'Simplified Procurement', d: 'Sourcing, comparisons and purchase tracking designed to be straightforward.' },
    { i: '🧠', t: 'Smarter Business Decisions', d: 'Insights that help owners and managers act with more confidence.' },
    { i: '🤝', t: 'Improved Customer Relationships', d: 'Loyalty, feedback and personalised engagement build lasting connection.' },
    { i: '📱', t: 'More Convenient Digital Experiences', d: 'Ordering and discovery that feel simple for customers.' },
    { i: '🌱', t: 'A Scalable Ecosystem', d: 'Built to grow from a single outlet to broader hospitality and commerce.' }
  ];

  var WHO = [
    { i: '🍽', t: 'Restaurants', d: 'Order, billing, inventory and customer tools designed for everyday restaurant operations.' },
    { i: '☕', t: 'Cafes and QSRs', d: 'Fast, simple ordering and billing workflows built for quick-service formats.' },
    { i: '🏨', t: 'Hotels and Hospitality Businesses', d: 'Planned solutions for hospitality operations and guest experiences.' },
    { i: '🚚', t: 'Food Suppliers and Distributors', d: 'A connected procurement and supplier network for sourcing and delivery.' },
    { i: '🛠', t: 'Business Service Providers', d: 'Technology and collaboration opportunities across the ecosystem.' },
    { i: '👥', t: 'Everyday Customers', d: 'Discovery, ordering, rewards and engagement through one experience.' }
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
      '<div class="card-ico">' + x.i + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<p>' + x.d + '</p>' +
      (x.plan ? '<span class="plan">Planned Feature</span>' : '') +
      '</article>';
  }

  renderGrid('solutionsGrid', SOLUTIONS, function (x) {
    return '<article class="card reveal">' +
      '<div class="card-ico">' + x.i + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<p>' + x.d + '</p>' +
      '<span class="plan">Planned Feature</span>' +
      '</article>';
  });

  renderGrid('whyGrid', WHY, cardHTML);

  renderGrid('whoGrid', WHO, function (x) {
    return '<article class="card reveal">' +
      '<div class="card-ico">' + x.i + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<p>' + x.d + '</p>' +
      '</article>';
  });

  renderGrid('roadmapGrid', ROADMAP, function (x) {
    var lis = x.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
    return '<article class="phase reveal">' +
      '<div class="phase-num">' + x.n + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<span class="phase-tag">' + x.tag + '</span>' +
      '<ul>' + lis + '</ul>' +
      '</article>';
  });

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

  /* ---------- Scroll reveal (fail-safe: IO + in-viewport + scroll fallback) ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealInViewport() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (r) {
      if (r.classList.contains('revealed')) return;
      var rect = r.getBoundingClientRect();
      if (rect.top < vh * 0.92 && rect.bottom > 0) r.classList.add('revealed');
    });
  }

  // reveal what's already visible on load
  revealInViewport();

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('revealed'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (r) { io.observe(r); });
  }

  // scroll fallback — guarantees reveal even if IntersectionObserver is throttled/unavailable
  window.addEventListener('scroll', revealInViewport, { passive: true });
  window.addEventListener('resize', revealInViewport, { passive: true });

  // final safety net — never leave content hidden (e.g. IO + scroll both unavailable)
  setTimeout(function () {
    revealEls.forEach(function (r) { r.classList.add('revealed'); });
  }, 2500);

  /* ---------- Hero ecosystem animation (connected nodes) ---------- */
  var canvas = el('ecoCanvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, nodes = [], hub = { x: 0.5, y: 0.5, r: 26 };
    var NODE_LABELS = ['Customers', 'Restaurants', 'Suppliers', 'Hotels', 'Services'];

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
          x: W / 2 + Math.cos(ang) * rad,
          y: H / 2 + Math.sin(ang) * rad,
          bx: W / 2 + Math.cos(ang) * rad,
          by: H / 2 + Math.sin(ang) * rad,
          r: 7 + (k % 3) * 2,
          ph: Math.random() * Math.PI * 2,
          label: NODE_LABELS[k % NODE_LABELS.length],
          cyan: k % 2 === 1
        });
      }
    }

    function line(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }

    function draw(t) {
      var time = t * 0.001;
      ctx.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2;

      // connection lines (pulsing)
      for (var i = 0; i < nodes.length; i++) {
        var nd = nodes[i];
        var pulse = 0.35 + 0.25 * Math.sin(time * 1.5 + nd.ph);
        ctx.strokeStyle = nd.cyan ? 'rgba(56,200,217,' + pulse + ')' : 'rgba(53,109,255,' + pulse + ')';
        ctx.lineWidth = 1.5;
        line(cx, cy, nd.x, nd.y);
      }

      // hub
      var hubPulse = 0.08 + 0.04 * Math.sin(time * 2);
      var hubGrad = ctx.createLinearGradient(cx - 30, cy - 30, cx + 30, cy + 30);
      hubGrad.addColorStop(0, '#356DFF'); hubGrad.addColorStop(1, '#38C8D9');
      ctx.beginPath(); ctx.arc(cx, cy, hub.r + 14, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(53,109,255,' + hubPulse + ')'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, hub.r, 0, Math.PI * 2);
      ctx.fillStyle = hubGrad; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('BP', cx, cy);

      // nodes
      for (var j = 0; j < nodes.length; j++) {
        var nd2 = nodes[j];
        var drift = Math.sin(time * 0.7 + nd2.ph) * 4;
        nd2.x = nd2.bx + drift; nd2.y = nd2.by + Math.cos(time * 0.6 + nd2.ph) * 4;
        ctx.beginPath(); ctx.arc(nd2.x, nd2.y, nd2.r, 0, Math.PI * 2);
        ctx.fillStyle = nd2.cyan ? '#38C8D9' : '#356DFF';
        ctx.globalAlpha = 0.9; ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = '#fff'; ctx.font = '600 9px Inter, sans-serif';
        ctx.fillText(nd2.label, nd2.x, nd2.y + nd2.r + 12);
      }
    }

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.addEventListener('resize', resize);
    resize();
    if (reduced) {
      draw(0); // one static frame, no loop
    } else {
      requestAnimationFrame(function loop(t) { draw(t); requestAnimationFrame(loop); });
    }
  }

  /* ---------- Form (Notify Me) ---------- */
  var form = el('signupForm');
  if (form) {
    var msg = el('formMsg'), btn = el('signupBtn');
    function setMsg(text, ok) { if (msg) { msg.textContent = text; msg.className = 'form-msg ' + (ok ? 'ok' : 'err'); } }
    function markInvalid(input, bad) { if (input) input.classList.toggle('invalid', bad); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // honeypot: if the hidden 'website' field has a value, this is a bot — silently drop.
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

      // Real backend required — never a fake success.
      if (!FORM_ENDPOINT) {
        setMsg('Submission is not available yet — the signup backend is being connected. Please email contact@bellpoint.in instead.', false);
        return;
      }

      btn.disabled = true; btn.textContent = 'Submitting…';
      var payload = {
        name: name.value.trim(), email: email.value.trim(),
        business: biz.value.trim(), user_type: user.value
      };
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('Bad status ' + r.status);
        return r.json();
      }).then(function (res) {
        if (res && res.success) {
          setMsg('Thank you! You are on the early interest list. We will keep you posted.', true);
          form.reset();
        } else {
          setMsg('Something went wrong on our side. Please try again or email contact@bellpoint.in.', false);
        }
      }).catch(function () {
        setMsg('Could not reach the signup service. Please try again or email contact@bellpoint.in.', false);
      }).finally(function () {
        btn.disabled = false; btn.textContent = 'Notify Me';
      });
    });
  }

})();
