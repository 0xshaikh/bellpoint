/* ===== BellPoint app.js =====
   BellPoint — connected hospitality & commerce ecosystem.
   Data-driven sections: solutions grid + roadmap. Honest forms, FAQ, drawer.
*/
(function () {
  'use strict';

  /* JS active — gate reveal animation behind this class (no JS = content visible) */
  document.documentElement.classList.add('js');

  /* ---------- Config ---------- */
  // Real backend endpoint for the early-access form (set when the backend is live).
  // MUST be a real endpoint; empty = honest "not connected" message (never a fake success).
  var FORM_ENDPOINT = ''; // e.g. 'https://example.com/register.php' or '/register'

  /* ---------- Icons (stroke = currentColor, 24x24) ---------- */
  var ICONS = {
    'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1" /> <rect width="7" height="5" x="14" y="3" rx="1" /> <rect width="7" height="9" x="14" y="12" rx="1" /> <rect width="7" height="5" x="3" y="16" rx="1" />',
    'receipt': '<path d="M12 17V7" /> <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /> <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />',
    'package': '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" />',
    'shopping-bag': '<path d="M16 10a4 4 0 0 1-8 0" /> <path d="M3.103 6.034h17.794" /> <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',
    'network': '<rect x="16" y="16" width="6" height="6" rx="1" /> <rect x="2" y="16" width="6" height="6" rx="1" /> <rect x="9" y="2" width="6" height="6" rx="1" /> <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /> <path d="M12 12V8" />',
    'building-2': '<path d="M10 12h4" /> <path d="M10 8h4" /> <path d="M14 21v-3a2 2 0 0 0-4 0v3" /> <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" /> <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />',
    'coffee': '<path d="M10 2v2" /> <path d="M14 2v2" /> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /> <path d="M6 2v2" />',
    'message-circle': '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',
    'bar-chart-3': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /> <path d="M18 17V9" /> <path d="M13 17V5" /> <path d="M8 17v-3" />'
  };

  function icon(name, size) {
    var c = ICONS[name] || ICONS['bar-chart-3'];
    return '<svg viewBox="0 0 24 24" width="' + (size || 22) + '" height="' + (size || 22) + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + c + '</svg>';
  }

  /* ---------- Component data ---------- */
  var SOLUTIONS = [
    { i: 'layout-dashboard', t: 'Connected Restaurant Operations', d: 'Order, table, takeaway and multi-outlet operations designed for everyday restaurant workflows.', href: '#industries' },
    { i: 'receipt', t: 'POS and Billing', d: 'Digital billing with GST support and clear sales reporting.', href: '#industries' },
    { i: 'package', t: 'Inventory and Cost Control', d: 'Raw-material inventory, recipe costing and food-cost analysis with visibility.', href: '#industries' },
    { i: 'shopping-bag', t: 'Procurement Marketplace', d: 'Sourcing, supplier comparisons and purchase tracking across food, packaging and hotel supplies.', href: '#marketplace' },
    { i: 'network', t: 'Supplier Network', d: 'Discover and compare suppliers; manage quotations, purchase orders and deliveries.', href: '#suppliers' },
    { i: 'building-2', t: 'Hotel and Hospitality Solutions', d: 'Procurement, linen, amenities, housekeeping and equipment sourcing for hotels.', href: '#industries' },
    { i: 'coffee', t: 'Catering and Event Solutions', d: 'Bulk procurement, menu costing, event workflows and custom-branded water.', href: '#industries' },
    { i: 'message-circle', t: 'Customer Experience', d: 'Discovery, loyalty, rewards and engagement for customers.', href: '#ecosystem' },
    { i: 'bar-chart-3', t: 'Business Analytics', d: 'Sales, expense and profitability insights across outlets.', href: '#revenue' }
  ];

  var ROADMAP = [
    { n: '1', t: 'Foundation', tag: 'Planned', future: false, items: ['Business onboarding', 'Supplier onboarding', 'Business profiles', 'Core restaurant workflows', 'Basic procurement', 'Supplier discovery', 'Manual-assisted fulfilment pilot'] },
    { n: '2', t: 'Restaurant Ecosystem', tag: 'Planned', future: false, items: ['Inventory', 'Recipe costing', 'Purchase orders', 'Supplier comparison', 'Customer engagement', 'Loyalty', 'Direct ordering'] },
    { n: '3', t: 'Hospitality Expansion', tag: 'Planned', future: false, items: ['Hotel procurement', 'Hotel linen marketplace', 'Amenities', 'Housekeeping supplies', 'Equipment and maintenance network'] },
    { n: '4', t: 'Catering and Events', tag: 'Planned', future: false, items: ['Caterer onboarding', 'Event management workflows', 'Bulk procurement', 'Custom water bottles', 'Event vendor network', 'Event budgeting tools'] },
    { n: '5', t: 'Intelligent Ecosystem', tag: 'Future', future: true, items: ['Demand forecasting', 'Smart reorder suggestions', 'AI-assisted insights', 'Advanced supplier analytics', 'Multi-outlet intelligence', 'More integrations'] },
    { n: '6', t: 'Wider Commerce Network', tag: 'Future', future: true, items: ['Pan-India expansion', 'Additional business categories', 'Enterprise partnerships', 'International expansion where commercially and legally feasible'] }
  ];

  function el(id) { return document.getElementById(id); }

  function renderGrid(id, items, fn) {
    var host = el(id);
    if (!host) return;
    host.innerHTML = items.map(fn).join('');
  }

  renderGrid('solutionsGrid', SOLUTIONS, function (x) {
    return '<article class="card reveal">' +
      '<div class="card-ico">' + icon(x.i) + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<p>' + x.d + '</p>' +
      (x.href ? '<a class="card-link" href="' + x.href + '">Explore <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>' : '<span class="plan">Planned Feature</span>') +
      '</article>';
  });

  renderGrid('roadmapGrid', ROADMAP, function (x) {
    var lis = x.items.map(function (it) { return '<li>' + it + '</li>'; }).join('');
    return '<article class="phase reveal">' +
      '<div class="phase-num">' + x.n + '</div>' +
      '<h3>' + x.t + '</h3>' +
      '<span class="phase-tag' + (x.future ? ' future' : '') + '">' + x.tag + '</span>' +
      '<ul>' + lis + '</ul>' +
      '</article>';
  });

  /* ---------- Nav: transparent -> blurred bg after 80px scroll ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    function onScroll() { if (window.scrollY > 80) nav.classList.add('scrolled'); else nav.classList.remove('scrolled'); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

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
      if (e.target.tagName === 'A') { drawer.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.classList.remove('open'); }
    });
  }

  /* ---------- Scroll reveal (fail-safe: IO + in-viewport + scroll fallback) ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  revealEls.forEach(function (r) {
    var parent = r.parentElement;
    if (!parent) return;
    var sibs = parent.querySelectorAll(':scope > .reveal');
    var idx = Array.prototype.indexOf.call(sibs, r);
    if (idx > 0) r.style.transitionDelay = (Math.min(idx, 6) * 0.1) + 's';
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

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var q = item.querySelector('.faq-q'), a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var open = item.classList.contains('open');
      // close others for a clean single-open accordion
      faqItems.forEach(function (it) {
        if (it !== item && it.classList.contains('open')) {
          it.classList.remove('open');
          var oq = it.querySelector('.faq-q'); if (oq) oq.setAttribute('aria-expanded', 'false');
          var oa = it.querySelector('.faq-a'); if (oa) oa.style.maxHeight = null;
        }
      });
      if (open) { item.classList.remove('open'); q.setAttribute('aria-expanded', 'false'); a.style.maxHeight = null; }
      else { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  /* ---------- Registration pathway tabs ---------- */
  var tabs = document.querySelectorAll('.path-tab');
  var catSel = el('fcat');
  var PATH_TO_CAT = {
    business: 'restaurant', supplier: 'supplier', caterer: 'caterer',
    event: 'event', hotel: 'hotel', tech: 'service', customer: 'customer'
  };
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var p = tab.getAttribute('data-path');
      if (catSel && PATH_TO_CAT[p]) catSel.value = PATH_TO_CAT[p];
    });
  });

  /* ---------- Early access form (honest — no backend yet) ---------- */
  var form = el('signupForm');
  if (form) {
    var msg = el('formMsg'), btn = el('signupBtn');
    function setMsg(text, ok) { if (msg) { msg.textContent = text; msg.className = 'form-msg ' + (ok ? 'ok' : 'err'); } }
    function markInvalid(input, bad) { if (input) input.classList.toggle('invalid', bad); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = el('fwebsite');
      if (hp && hp.value) return; // honeypot — silently drop bots
      var name = el('fname'), mobile = el('fmobile'), email = el('femail'), consent = el('fconsent');
      var bad = false;
      if (!name.value.trim()) { markInvalid(name, true); bad = true; } else markInvalid(name, false);
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email.value.trim())) { markInvalid(email, true); bad = true; } else markInvalid(email, false);
      var mobRe = /^[+\d][\d\s-]{8,14}$/;
      if (!mobRe.test(mobile.value.trim())) { markInvalid(mobile, true); bad = true; } else markInvalid(mobile, false);
      if (!consent.checked) { setMsg('Please accept the consent to be contacted.', false); return; }
      if (bad) { setMsg('Please complete the required fields correctly.', false); return; }

      if (!FORM_ENDPOINT) {
        setMsg('Submission is not available yet — the early-access backend is being connected. Please email contact@bellpoint.in instead.', false);
        return;
      }

      btn.disabled = true; btn.textContent = 'Submitting…';
      var payload = {
        name: name.value.trim(), mobile: mobile.value.trim(), email: email.value.trim(),
        category: (catSel && catSel.value) ? catSel.value : '',
        business: (el('fbiz') || {}).value || '', city: (el('fcity') || {}).value || '',
        address: (el('faddr') || {}).value || '', gstin: (el('fgst') || {}).value || '',
        fssai: (el('ffssai') || {}).value || '', website: (el('fweb') || {}).value || '',
        message: (el('fmsg') || {}).value || ''
      };
      fetch(FORM_ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      }).then(function (r) { if (!r.ok) throw new Error('Bad status ' + r.status); return r.json(); })
        .then(function (res) {
          if (res && res.success) { setMsg('Thank you! Your interest is recorded. We will keep you posted.', true); form.reset(); }
          else { setMsg('Something went wrong on our side. Please try again or email contact@bellpoint.in.', false); }
        }).catch(function () { setMsg('Could not reach the signup service. Please try again or email contact@bellpoint.in.', false); })
        .finally(function () { btn.disabled = false; btn.textContent = 'Register Interest'; });
    });
  }

  /* ---------- Hero ambient particle network (lightweight canvas) ---------- */
  var heroCanvas = el('heroCanvas');
  if (heroCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ctx = heroCanvas.getContext('2d');
    var hero = document.querySelector('.hero');
    var P = [], W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    var running = true, rafId = null;
    var mx = 0, my = 0;

    function resize() {
      if (!hero) return;
      var r = hero.getBoundingClientRect();
      W = r.width; H = r.height;
      heroCanvas.width = W * DPR; heroCanvas.height = H * DPR;
      heroCanvas.style.width = W + 'px'; heroCanvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var count = Math.min(64, Math.floor((W * H) / 16000));
      P = [];
      for (var i = 0; i < count; i++) {
        P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: Math.random() * 1.6 + 0.6, a: Math.random() * 0.4 + 0.15 });
      }
    }

    function step() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      var linkD = 150;
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.x += p.vx + mx * 0.02; p.y += p.vy + my * 0.02;
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
        // links
        for (var j = i + 1; j < P.length; j++) {
          var q = P[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkD) {
            var o = (1 - d / linkD) * 0.22;
            ctx.strokeStyle = 'rgba(232,148,10,' + o.toFixed(3) + ')';
            ctx.lineWidth = 0.7;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        // node
        ctx.fillStyle = 'rgba(242,160,54,' + p.a.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      rafId = requestAnimationFrame(step);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', function (e) {
      var r = heroCanvas.getBoundingClientRect();
      mx = (e.clientX - r.left - W / 2) / W; my = (e.clientY - r.top - H / 2) / H;
    }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var vis = en[0].isIntersecting;
        if (vis && !running) { running = true; rafId = requestAnimationFrame(step); }
        else if (!vis && running) { running = false; if (rafId) cancelAnimationFrame(rafId); }
      }, { threshold: 0.05 }).observe(heroCanvas);
    }
    resize();
    rafId = requestAnimationFrame(step);
    // re-layout once fonts settle
    setTimeout(resize, 400);
  }

})();
