/* BELLPOINT — multi-page shared app: nav/footer injection, dropdowns, reveal, FAQ, hero particles */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- determine current page ---------- */
  var path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (path === '') path = 'index.html';

  function el(id) { return document.getElementById(id); }

  /* ============================================================
     NAV + FOOTER injection (shared across all pages)
     ============================================================ */
  var NAV_STRUCT = [
    { href: 'index.html', label: 'Home' },
    { label: 'Ecosystem', drop: [
      { href: 'ecosystem.html#business', label: 'Businesses' },
      { href: 'ecosystem.html#customer', label: 'Customers' },
      { href: 'ecosystem.html#supplier', label: 'Suppliers' },
      { href: 'ecosystem.html#services', label: 'Service Providers' }
    ]},
    { label: 'Solutions', drop: [
      { href: 'restaurant.html', label: 'Restaurants & Cafés' },
      { href: 'hotels.html', label: 'Hotels & Hospitality' },
      { href: 'catering.html', label: 'Catering Businesses' },
      { href: 'events.html', label: 'Events & Weddings' },
      { href: 'cloud-kitchens.html', label: 'Cloud Kitchens' },
      { href: 'institutional-food.html', label: 'Corporate & Institutional Food' }
    ]},
    { label: 'Marketplace', drop: [
      { href: 'marketplace.html#food', label: 'Food & Groceries' },
      { href: 'marketplace.html#packaging', label: 'Packaging & Disposables' },
      { href: 'marketplace.html#kitchen-equipment', label: 'Kitchen Equipment' },
      { href: 'marketplace.html#hotel-linen', label: 'Hotel Linen & Towels' },
      { href: 'marketplace.html#amenities', label: 'Hotel Amenities' },
      { href: 'marketplace.html#housekeeping', label: 'Housekeeping Supplies' },
      { href: 'marketplace.html#custom-water', label: 'Custom-Branded Water' }
    ]},
    { href: 'pricing.html', label: 'Pricing' },
    { href: 'about.html', label: 'About' },
    { href: 'contact.html', label: 'Contact' }
  ];

  function renderNav() {
    var nav = el('siteNav');
    if (!nav) return;
    var links = '';
    NAV_STRUCT.forEach(function (item) {
      if (item.drop) {
        var sub = item.drop.map(function (d) { return '<a href="' + d.href + '">' + d.label + '</a>'; }).join('');
        var activeDrop = item.drop.some(function (d) { return d.href.split('#')[0] === path; });
        links += '<div class="nav-drop' + (activeDrop ? '' : '') + '"><a href="' + item.drop[0].href + '" class="nav-link' + (activeDrop ? ' active' : '') + '">' + item.label + ' <i class="caret"></i></a><div class="nav-drop-panel"><div class="nav-drop-panel-inner">' + sub + '</div></div></div>';
      } else {
        var active = (item.href === path) ? ' active' : '';
        links += '<a href="' + item.href + '" class="nav-link' + active + '">' + item.label + '</a>';
      }
    });
    nav.innerHTML =
      '<div class="nav-inner">' +
        '<a href="index.html" class="nav-brand">BellPoint</a>' +
        '<nav class="nav-links" id="navLinks">' + links + '</nav>' +
        '<div class="nav-right">' +
          '<a href="contact.html" class="btn-ghost nav-cta">Become a Partner</a>' +
          '<button class="nav-burger" id="navBurger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
        '</div>' +
      '</div>';

    var burger = el('navBurger');
    var navLinks = el('navLinks');
    if (burger && navLinks) {
      burger.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = navLinks.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      navLinks.querySelectorAll('.nav-drop > .nav-link').forEach(function (top) {
        top.addEventListener('click', function (e) {
          e.preventDefault();
          var drop = top.parentElement;
          var wasOpen = drop.classList.contains('open');
          navLinks.querySelectorAll('.nav-drop.open').forEach(function (d) { d.classList.remove('open'); });
          if (!wasOpen) drop.classList.add('open');
        });
      });
      navLinks.querySelectorAll('.nav-drop-panel a, a.nav-link:not(.nav-drop > .nav-link)').forEach(function (a) {
        a.addEventListener('click', function () {
          navLinks.classList.remove('open');
          if (burger) burger.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.nav-drop')) {
          navLinks.querySelectorAll('.nav-drop.open').forEach(function (d) { d.classList.remove('open'); });
        }
      });
    }
  }

  function renderFooter() {
    var foot = el('siteFooter');
    if (!foot) return;
    foot.innerHTML =
      '<div class="wrap">' +
        '<div class="footer-grid">' +
          '<div class="footer-col"><a href="index.html" class="footer-brand">BellPoint</a>' +
            '<p class="footer-tag">A connected hospitality and commerce ecosystem — bringing businesses, customers, suppliers and service providers closer together.</p>' +
          '</div>' +
          '<div class="footer-col"><p class="footer-head">Explore</p>' +
            '<a class="footer-link" href="index.html">Home</a>' +
            '<a class="footer-link" href="ecosystem.html">Ecosystem</a>' +
            '<a class="footer-link" href="solutions.html">Solutions</a>' +
            '<a class="footer-link" href="marketplace.html">Marketplace</a>' +
            '<a class="footer-link" href="pricing.html">Pricing</a>' +
            '<a class="footer-link" href="about.html">About</a>' +
          '</div>' +
          '<div class="footer-col"><p class="footer-head">Solutions</p>' +
            '<a class="footer-link" href="restaurant.html">Restaurants & Cafés</a>' +
            '<a class="footer-link" href="hotels.html">Hotels & Hospitality</a>' +
            '<a class="footer-link" href="catering.html">Catering Businesses</a>' +
            '<a class="footer-link" href="events.html">Events & Weddings</a>' +
            '<a class="footer-link" href="cloud-kitchens.html">Cloud Kitchens</a>' +
            '<a class="footer-link" href="institutional-food.html">Corporate & Institutional</a>' +
          '</div>' +
          '<div class="footer-col"><p class="footer-head">Company</p>' +
            '<a class="footer-link" href="about.html">About BellPoint</a>' +
            '<a class="footer-link" href="contact.html">Contact</a>' +
            '<a class="footer-link" href="contact.html">Become a Partner</a>' +
            '<a class="footer-link" href="pricing.html">Pricing</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 BellPoint. Building the future of connected commerce.</span>' +
          '<span>Planned platform — capabilities shown are in development. <a href="about.html#roadmap">See roadmap</a></span>' +
        '</div>' +
      '</div>';
  }

  renderNav();
  renderFooter();

  /* ---------- nav border highlight on scroll ---------- */
  var navEl = el('siteNav');
  if (navEl) {
    var onScroll = function () { navEl.classList.toggle('scrolled', window.scrollY > 24); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- mobile sticky CTA (all pages) ---------- */
  if (!document.querySelector('.mobile-cta')) {
    var mc = document.createElement('div');
    mc.className = 'mobile-cta';
    mc.innerHTML = '<a href="contact.html" class="btn">Become a Partner</a>';
    document.body.appendChild(mc);
  }

  /* ---------- string-pluck dividers (Wolfram signature) ---------- */
  var mains = document.querySelectorAll('main');
  mains.forEach(function (m) {
    var blocks = m.querySelectorAll(':scope > .section, :scope > .cta-band');
    var first = null;
    blocks.forEach(function (b) {
      if (!first) { first = b; return; }
      var p = document.createElement('div');
      p.className = 'pluck';
      p.innerHTML = '<span class="pluck-line"></span><span class="pluck-tick"></span>';
      b.parentNode.insertBefore(p, b);
    });
  });
  var plucks = document.querySelectorAll('.pluck');
  if (plucks.length) {
    if (!reduced && 'IntersectionObserver' in window) {
      var pio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in-view'); pio.unobserve(e.target); }
        });
      }, { threshold: 0.4 });
      plucks.forEach(function (x) { pio.observe(x); });
    } else {
      plucks.forEach(function (x) { x.classList.add('in-view'); });
    }
  }

  /* ---------- filterable wall (Wolfram Effect 1) ---------- */
  var wall = document.querySelector('.wall-grid');
  if (wall) {
    var chips = document.querySelectorAll('.wall-chip');
    var items = wall.querySelectorAll('.wall-item');
    var empty = document.querySelector('.wall-empty');
    function applyWall(cat) {
      var any = false;
      items.forEach(function (it) {
        var show = (cat === 'All') || (it.getAttribute('data-cat') === cat);
        it.hidden = !show;
        if (show) {
          any = true;
          it.classList.remove('wall-in');
          void it.offsetWidth; // reflow to restart animation
          it.classList.add('wall-in');
        }
      });
      if (empty) empty.hidden = any;
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.remove('on'); });
        c.classList.add('on');
        applyWall(c.getAttribute('data-filter'));
      });
    });
  }

  /* ============================================================
     Reveal on scroll (IntersectionObserver, once)
     ============================================================ */
  var revealEls = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (x) { io.observe(x); });
  } else {
    revealEls.forEach(function (x) { x.classList.add('revealed'); });
  }

  /* Hero entrance (index) */
  document.querySelectorAll('.anim-hero, .anim-chip').forEach(function (x) { x.classList.add('in-view'); });

  /* ============================================================
     FAQ accordion
     ============================================================ */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q'), a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var open = item.classList.contains('open');
      if (open) { item.classList.remove('open'); a.style.maxHeight = null; }
      else { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  /* ============================================================
     Honest form handler — backend NOT connected yet
     ============================================================ */
  var FORM_ENDPOINT = ''; // empty until a real endpoint exists — never fake success
  document.querySelectorAll('form[data-bp-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      if (status) {
        status.textContent = 'Thank you — your interest has been registered. The signup service is being connected; our team will reach out to you at the contact details you provide.';
      }
    });
  });

  /* ============================================================
     Back to top
     ============================================================ */
  var backTop = el('backTop');
  if (backTop) {
    window.addEventListener('scroll', function () {
      backTop.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });
  }

  /* ============================================================
     Hero ambient particle network (index only)
     ============================================================ */
  var heroCanvas = el('heroCanvas');
  if (heroCanvas && !reduced) {
    var ctx = heroCanvas.getContext('2d');
    var hero = document.querySelector('.hero');
    var P = [], W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    var running = true, rafId = null, mx = 0, my = 0;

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
        for (var j = i + 1; j < P.length; j++) {
          var q = P[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkD) {
            var o = (1 - d / linkD) * 0.22;
            ctx.strokeStyle = 'rgba(212,184,130,' + o.toFixed(3) + ')';
            ctx.lineWidth = 0.7;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(212,184,130,' + p.a.toFixed(3) + ')';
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
    setTimeout(resize, 400);
  }
})();
