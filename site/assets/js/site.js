/* Shared chrome (nav + footer), reveal-on-scroll and parallax. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav + footer ---------- */
  var arrowSvg = '<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M5 14h18M15 6l8 8-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  window.ARROW = arrowSvg;
  /* Favicon mark: three discs that multiply to cobalt (Paper nav "Brand"). */
  var logoSvg = '<svg viewBox="0 0 32 32" aria-hidden="true"><g style="isolation:isolate"><circle cx="13" cy="18" r="10.5" fill="#4CC7FA" style="mix-blend-mode:multiply"/><circle cx="19" cy="19" r="10.5" fill="#B875F5" style="mix-blend-mode:multiply"/><circle cx="18" cy="13" r="10.5" fill="#A2B2EE" style="mix-blend-mode:multiply"/></g></svg>';

  var header = document.querySelector('.site-header');
  if (header) {
    var active = header.getAttribute('data-active');
    var home = active === '';
    /* Home: in-page anchors with scroll-spy. Other pages: Work, About, Experience and Contact go to the homepage sections; Approach is its own page. */
    var items = [
      ['work', 'Work', home ? '#work' : 'index.html#work'],
      ['about', 'About', home ? '#about' : 'index.html#about'],
      ['experience', 'Experience', home ? '#experience' : 'index.html#experience'],
      ['approach', 'Approach', home ? '#approach' : 'approach.html'],
      ['contact', 'Contact', home ? '#contact' : 'index.html#contact']
    ];
    var links = items.map(function (l) {
      return '<a class="nav-link" data-key="' + l[0] + '" data-label="' + l[1] + '" href="' + l[2] + '"' + (active === l[0] ? ' aria-current="page"' : '') + '>' + l[1] + '</a>';
    }).join('');
    /* Header height between pages. The homepage header is tall at the top and compact once
       scrolled; work and Approach pages are always compact. Remember the height on leaving,
       open the next page at that height, then let the padding transition ease it.
       The class goes on before the nav exists, so its first style is already the old height. */
    var isTall = function () { return home && !location.hash && (window.scrollY || 0) <= 24; };
    var fromH = null;
    try { fromH = sessionStorage.getItem('navH'); sessionStorage.removeItem('navH'); } catch (e) {}
    var nowH = isTall() ? 'tall' : 'compact';
    if (fromH && fromH !== nowH && !reduce) {
      header.classList.add('from-' + fromH);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { header.classList.remove('from-' + fromH); });
      });
    }
    var menuBtn = '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-sheet">' +
      '<span class="menu-label">Menu</span>' +
      '<svg class="i-menu" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 7h14M3 13h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' +
      '<svg class="i-close" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>';
    header.innerHTML = '<div class="wrap"><nav class="nav"><a class="logo rest" href="index.html">' + logoSvg + 'Paul Coombs</a><div class="nav-links">' + links + '</div>' + menuBtn + '</nav></div>';

    /* Phone menu: a sheet under the header and a mask over the page. The sheet stops short,
       so the mask is always there near the thumb; tapping it closes the menu. */
    var sheet = document.createElement('nav');
    sheet.className = 'menu-sheet';
    sheet.id = 'menu-sheet';
    sheet.setAttribute('aria-label', 'Menu');
    sheet.innerHTML = items.map(function (l, i) {
      return '<a class="menu-link" href="' + l[2] + '"><span class="num">0' + (i + 1) + '</span><span class="t">' + l[1] + '</span></a>';
    }).join('');
    var mask = document.createElement('div');
    mask.className = 'menu-mask';
    mask.setAttribute('aria-hidden', 'true');
    header.after(mask, sheet);
    var btn = header.querySelector('.menu-btn');
    var label = btn.querySelector('.menu-label');
    var setMenu = function (open) {
      document.documentElement.classList.toggle('menu-open', open);
      header.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      label.textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    mask.addEventListener('click', function () { setMenu(false); });
    sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.matchMedia('(max-width: 640px)').addEventListener('change', function (m) { if (!m.matches) setMenu(false); });

    /* After clicking the logo the pointer is still over it when the new page loads, so it
       would open in its hover state. Hold it at rest until the pointer leaves the logo. */
    var logo = header.querySelector('.logo');
    var wake = function (e) {
      if (e.type === 'pointermove' && logo.contains(e.target)) return;
      logo.classList.remove('rest');
      logo.removeEventListener('pointerleave', wake);
      document.removeEventListener('pointermove', wake);
    };
    logo.addEventListener('pointerleave', wake);
    document.addEventListener('pointermove', wake, { passive: true });

    window.addEventListener('pagehide', function () {
      var h = home && !header.classList.contains('scrolled') && (window.scrollY || 0) <= 24 ? 'tall' : 'compact';
      try { sessionStorage.setItem('navH', h); } catch (e) {}
    });
  }

  var footer = document.querySelector('.site-footer');
  if (footer) {
    footer.innerHTML = '<div class="wrap"><div class="footer"><span class="name">Paul Coombs</span><div class="links">' +
      '<button class="foot-copy" type="button" data-copy="paul.coombs@gmail.com" aria-label="Copy email address paul.coombs@gmail.com">paul.coombs@gmail.com<span class="copy-tip" role="status" aria-live="polite">Copied</span></button>' +
      '<a href="https://www.linkedin.com/in/paulcoombs" target="_blank" rel="noopener">linkedin.com/in/paulcoombs</a></div></div></div>';
  }

  document.querySelectorAll('[data-arrow]').forEach(function (el) { el.innerHTML = arrowSvg; });

  /* ---------- Arriving with a #section (e.g. index.html#work from another page) ----------
     Smooth scrolling can swallow the browser's own jump on load, so jump there ourselves. */
  function jumpToHash() {
    var id = location.hash && decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (!el) return;
    var root = document.documentElement, prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    el.scrollIntoView();
    root.style.scrollBehavior = prev;
  }
  if (location.hash) {
    requestAnimationFrame(jumpToHash);
    window.addEventListener('load', jumpToHash);
  }

  /* ---------- External links always open in a new tab ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="http"]');
    if (!a || a.hostname === location.hostname || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    window.open(a.href, '_blank', 'noopener');
  });

  /* ---------- Copy to clipboard ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var timer;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      function done() {
        btn.classList.add('copied');
        clearTimeout(timer);
        timer = setTimeout(function () { btn.classList.remove('copied'); }, 1600);
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
    });
  });

  /* ---------- Scroll-spy for the in-page nav (home only) ---------- */
  if (header && header.getAttribute('data-active') === '') {
    var navLinks = {};
    header.querySelectorAll('.nav-link').forEach(function (a) { navLinks[a.getAttribute('data-key')] = a; });
    var spyIds = ['work', 'about', 'experience', 'approach', 'contact'];
    var spyEls = spyIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var setCurrent = function () {
      var line = window.innerHeight * 0.35, cur = null;
      spyEls.forEach(function (el) { if (el.getBoundingClientRect().top <= line) cur = el.id; });
      var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && spyEls.length) cur = spyEls[spyEls.length - 1].id;
      Object.keys(navLinks).forEach(function (k) {
        if (k === cur) navLinks[k].setAttribute('aria-current', 'page'); else navLinks[k].removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', setCurrent, { passive: true });
    window.addEventListener('load', setCurrent);
    setCurrent();
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    var step = parseFloat(group.getAttribute('data-stagger')) || 0.09;
    Array.prototype.forEach.call(group.querySelectorAll(':scope > .reveal'), function (el, i) {
      el.style.setProperty('--d', (i * step).toFixed(2) + 's');
    });
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Parallax ---------- */
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.media-inner > img, .media.ph .media-inner'));
  var drift = Array.prototype.slice.call(document.querySelectorAll('[data-speed]'));
  var hero = document.querySelector('.hero');
  var ticking = false;

  function frame() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;
    var doc = document.documentElement;

    if (header) header.classList.toggle('scrolled', y > 24);
    if (reduce) return;

    /* images drift inside their frames */
    imgs.forEach(function (el) {
      var frameEl = el.closest('.media');
      var r = frameEl.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var rel = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); /* -1 .. 1 */
      rel = Math.max(-1, Math.min(1, rel));
      if (el.tagName === 'IMG') {
        var max = (el.offsetHeight - r.height) / 2;
        el.style.transform = 'translate3d(0,' + (rel * max * 0.95).toFixed(1) + 'px,0)';
      } else {
        el.style.setProperty('--py', (rel * -90).toFixed(1) + 'px');
      }
    });

    /* generic drift: translate by distance from viewport centre */
    drift.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var speed = parseFloat(el.getAttribute('data-speed'));
      var off = (r.top + r.height / 2 - vh / 2) * speed;
      el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0)';
    });

    /* hero: headline lags, blurb lags less, eyebrow fades */
    if (hero && y < vh * 1.4) {
      var h1 = hero.querySelector('h1');
      var blurb = hero.querySelector('.blurb');
      var eyebrow = hero.querySelector('.eyebrow');
      if (h1) h1.style.transform = 'translate3d(0,' + (y * 0.22).toFixed(1) + 'px,0)';
      if (blurb) blurb.style.transform = 'translate3d(0,' + (y * 0.1).toFixed(1) + 'px,0)';
      if (eyebrow) eyebrow.style.transform = 'translate3d(0,' + (y * 0.32).toFixed(1) + 'px,0)';
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', frame);
  frame();
  /* ---------- Segmented control: slide the thumb, then navigate ---------- */
  var seg = document.querySelector('.seg');
  if (seg && seg.querySelector('.thumb')) {
    Array.prototype.slice.call(seg.querySelectorAll('a')).forEach(function (a, idx) {
      a.addEventListener('click', function (ev) {
        if (a.getAttribute('aria-current') === 'page') { ev.preventDefault(); return; }
        if (reduce || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
        ev.preventDefault();
        seg.style.setProperty('--i', idx);
        seg.querySelectorAll('a').forEach(function (x) { x.removeAttribute('aria-current'); });
        a.setAttribute('aria-current', 'page');
        try { sessionStorage.setItem('segNav', '1'); } catch (e) {}
        setTimeout(function () { location.href = a.href; }, 120);
      });
    });
  }
})();
