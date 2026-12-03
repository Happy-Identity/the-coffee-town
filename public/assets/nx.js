/* NOIRÉ motion system (ported from the Framer site's custom code and overrides). */
(() => {
  const html = document.documentElement;
  // The site's animations are gentle, so they play for everyone (the client wants them visible
  // even on devices with "reduce motion" switched on).
  const reduce = false;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (n) => String(n).padStart(2, '0');
  const inEditor = window.Shopify && Shopify.designMode;

  /* 1. Page transition: ink curtain wipes up, route changes at 75% of the close, curtain lifts on arrival */
  const curtain = $('.nx-curtain');
  const hasHero = () => !!$('.nx-hero[data-open-capable]');
  function lift() {
    if (!curtain) return;
    if (html.classList.contains('nx-arrival')) {
      requestAnimationFrame(() => { curtain.classList.add('is-lifting'); setTimeout(() => { html.classList.remove('nx-arrival'); curtain.classList.remove('is-lifting'); }, 650); });
    }
  }
  if (!inEditor && curtain && !reduce) {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-no-transition')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.hash) return;
      if (/^\/(cart|checkout|account)/.test(url.pathname)) return;
      e.preventDefault();
      curtain.classList.add('is-closing');
      try { sessionStorage.setItem('nx-arrival', '1'); } catch (err) {}
      setTimeout(() => { location.href = url.href; }, 300);
    });
    window.addEventListener('pageshow', (e) => { if (e.persisted) { curtain.classList.remove('is-closing'); html.classList.remove('nx-arrival'); } });
  }

  /* 2. Home hero opening: logo, horizon line, media opens from the line, then type in order */
  const hero = $('.nx-hero[data-open-capable]');
  if (hero && !reduce && !inEditor) {
    hero.setAttribute('data-open', '');
    html.classList.add('nx-opening');
    if (html.classList.contains('nx-arrival')) { html.classList.remove('nx-arrival'); }
    setTimeout(() => { html.classList.remove('nx-opening'); hero.removeAttribute('data-open'); }, 5200);
  }
  lift();

  /* 3. Reveals and counters */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const el = en.target;
      // Scroll-linked: play when it comes up into view, play backwards when it goes back down out of view
      if (!en.isIntersecting) { if (en.boundingClientRect.top > 0 && !el.closest('.nx-hero')) el.classList.remove('is-in'); return; }
      el.classList.add('is-in');
      if (el.hasAttribute('data-nx-count')) countUp(el);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
  function countUp(el) {
    const end = parseFloat(el.getAttribute('data-nx-count'));
    if (isNaN(end) || reduce) return;
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => { const k = clamp((t - t0) / dur, 0, 1); const e = 1 - Math.pow(1 - k, 4); el.textContent = Math.round(end * e); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  function observe(root = document) { $$('[data-nx-reveal],[data-nx-image],[data-nx-count],.nx-lake__map', root).forEach((el) => io.observe(el)); }
  $$('.nx-map-draw').forEach((p) => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength())); } catch (e) {} });
  observe();

  /* 4. Header: solid after scrolling, hides on the way down, returns on the way up; phone menu */
  const hw = $('.nx-header-wrap'), header = $('.nx-header');
  let lastY = scrollY;
  function onHeaderScroll() {
    if (!header) return;
    const pw = document.querySelector(".page-wrapper"); const y = Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, pw ? pw.scrollTop : 0);
    header.classList.toggle('is-solid', y > 40 || header.classList.contains('is-open'));
    if (!header.classList.contains('is-open')) hw.classList.toggle('is-hidden', y > 240 && y > lastY + 2);
    if (y < lastY - 2) hw.classList.remove('is-hidden');
    lastY = y;
  }
  const toggle = $('.nx-header__toggle'), menu = $('.nx-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = !header.classList.contains('is-open');
      header.classList.toggle('is-open', open); menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : '';
      onHeaderScroll();
    });
    menu.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle.click(); });
  }

  /* 5. Smooth scroll: two-stage wheel glide on mouse wheels, native on touch, trackpads near native */
  let target = scrollY, current = scrollY, gliding = false;
  const maxY = () => document.documentElement.scrollHeight - innerHeight;
  // Wheel smoothing is handled by Lenis (ThemeScripts). Running both made the page shudder, so this one stays off.
  if (false) {
    window.addEventListener('wheel', (e) => {
      if (e.ctrlKey || document.body.style.overflow === 'hidden' || html.hasAttribute('scroll-lock')) return;
      if (maxY() < 2) return;
      if (e.target.closest('[data-nx-native-scroll], .nx-lightbox, .nx-pop, select, textarea')) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const trackpad = Math.abs(e.deltaY) < 40 && e.deltaMode === 0;
      if (!gliding) { target = current = scrollY; }
      target = clamp(target + e.deltaY * (e.deltaMode === 1 ? 32 : 1), 0, maxY());
      target = clamp(target, current - innerHeight * 1.5, current + innerHeight * 1.5);
      ease = trackpad ? 0.4 : 0.12;
      if (!gliding) { gliding = true; requestAnimationFrame(glide); }
    }, { passive: false });
    window.addEventListener('scroll', () => { if (!gliding) target = current = scrollY; }, { passive: true });
  }
  let ease = 0.12;
  function glide() {
    const d = target - current;
    current += Math.abs(d) < 1 ? d : d * ease;
    window.scrollTo(0, current);
    if (Math.abs(target - current) > 0.5) requestAnimationFrame(glide); else gliding = false;
  }
  function glideTo(y) {
    if (window.__ctLenis) { window.__ctLenis.scrollTo(y, { duration: 1.1 }); return; }
    if (reduce) { scrollTo(0, y); return; }
    const y0 = scrollY, dist = y - y0, dur = clamp(Math.abs(dist) / innerHeight * 420, 650, 1200), t0 = performance.now();
    gliding = true;
    const step = (t) => { const k = clamp((t - t0) / dur, 0, 1); const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; current = target = y0 + dist * e; scrollTo(0, current); if (k < 1) requestAnimationFrame(step); else gliding = false; };
    requestAnimationFrame(step);
  }
  window.nxGlideTo = glideTo;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const el = url.hash === '#top' || url.hash === '#MainContent' ? document.body : document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!el) return;
    e.preventDefault();
    glideTo(el === document.body ? 0 : el.getBoundingClientRect().top + scrollY - 88);
  });

  /* 6. Scroll-linked pieces: rooms track scrub, experience chapters, parallax, header */
  const rooms = $$('.nx-rooms');
  const chapters = $$('.nx-exp');
  const parallax = $$('[data-nx-parallax]');
  function sizeRooms() {
    rooms.forEach((s) => {
      const track = $('.nx-rooms__track', s), vp = $('.nx-rooms__viewport', s);
      if (!track || innerWidth < 990) { s.style.removeProperty('--runway'); return; }
      const over = Math.max(0, track.scrollWidth - vp.clientWidth);
      s._over = over; s.style.setProperty('--runway', over + innerHeight * 1.1 + 'px');
    });
    chapters.forEach((s) => { const n = $$('.nx-exp__photo', s).length || 1; s.style.setProperty('--runway', (innerWidth < 990 ? 0 : n * 70 + 30) + 'vh'); });
  }
  function onScroll() {
    onHeaderScroll();
    rooms.forEach((s) => {
      if (innerWidth < 990) return;
      const run = $('.nx-rooms__runway', s), r = run.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
      $('.nx-rooms__track', s).style.transform = `translate3d(${-p * (s._over || 0)}px,0,0)`;
      const bar = $('.nx-progress__rail', s); if (bar) bar.style.setProperty('--p', Math.max(.08, p));
    });
    chapters.forEach((s) => {
      if (innerWidth < 990 || s._clicked) return;
      const run = $('.nx-exp__runway', s); const r = run.getBoundingClientRect();
      const n = $$('.nx-exp__photo', s).length;
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, .999);
      setChapter(s, Math.floor(p * n));
    });
    if (!reduce) parallax.forEach((el) => {
      const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      const img = el.querySelector('img'); if (img) img.style.transform = `translate3d(0, ${k * -8}%, 0) scale(1.16)`;
    });
  }
  function setChapter(s, i) {
    if (s._i === i) return; s._i = i;
    $$('.nx-exp__photo', s).forEach((p, j) => p.classList.toggle('is-active', j === i));
    $$('.nx-exp__tab', s).forEach((t, j) => { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
  }
  chapters.forEach((s) => {
    setChapter(s, 0);
    $$('.nx-exp__tab', s).forEach((t, j) => t.addEventListener('click', () => {
      if (innerWidth < 990) { setChapter(s, j); return; }
      const run = $('.nx-exp__runway', s), n = $$('.nx-exp__photo', s).length;
      const top = run.getBoundingClientRect().top + scrollY, span = run.offsetHeight - innerHeight;
      glideTo(top + span * (j + .5) / n);
    }));
  });
  addEventListener('resize', () => { sizeRooms(); onScroll(); });
  addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('scroll', onHeaderScroll, { passive: true, capture: true });
  addEventListener('load', () => { sizeRooms(); onScroll(); });
  sizeRooms(); onScroll();

  /* 7. Guest words: word masks rise in, photo crossfades */
  $$('.nx-quotes').forEach((s) => {
    const slides = $$('.nx-quote-slide', s), photos = $$('.nx-quotes__photo img', s);
    slides.forEach((sl) => { const q = $('.nx-quote', sl); if (!q) return; let i = 0; q.innerHTML = q.textContent.trim().split(/\s+/).map((w) => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' '); });
    let cur = 0;
    const show = (n) => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((sl, j) => { sl.hidden = j !== cur; sl.classList.remove('is-in'); });
      photos.forEach((p, j) => p.classList.toggle('is-active', j === cur));
      requestAnimationFrame(() => requestAnimationFrame(() => slides[cur] && slides[cur].classList.add('is-in')));
    };
    /* Auto-change: next review every few seconds while the section is on screen;
       pauses while the visitor hovers or touches it, and restarts the timer after an arrow click. */
    const AUTO_MS = 4000;
    let timer = null, onScreen = false, paused = false;
    const tick = () => { clearTimeout(timer); timer = setTimeout(() => { if (onScreen && !paused && !document.hidden) show(cur + 1); tick(); }, AUTO_MS); };
    $$('[data-step]', s).forEach((b) => b.addEventListener('click', () => { show(cur + Number(b.dataset.step)); tick(); }));
    s.addEventListener('mouseenter', () => { paused = true; });
    s.addEventListener('mouseleave', () => { paused = false; tick(); });
    s.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    s.addEventListener('touchend', () => { setTimeout(() => { paused = false; tick(); }, 3000); }, { passive: true });
    let started = false;
    new IntersectionObserver((en) => {
      onScreen = en[0].isIntersecting;
      if (onScreen && !started) { started = true; show(cur); tick(); }
    }, { threshold: .3 }).observe(s);
  });

  /* 8. A day at NOIRÉ: film strip, time-true ruler, counter and lightbox */
  $$('.nx-day').forEach((s) => {
    const track = $('.nx-day__track', s), frames = $$('.nx-frame', s), ticks = $$('.nx-ruler button', s);
    const now = $('[data-day-now]', s), part = $('[data-day-part]', s), count = $('[data-day-count]', s);
    const mins = frames.map((f) => { const [h, m] = (f.dataset.time || '0:0').split(':').map(Number); return h * 60 + (m || 0); });
    const lo = Math.min(...mins), hi = Math.max(...mins);
    const placeTicks = () => ticks.forEach((t, i) => { t.style.left = (innerWidth < 810 ? (i / Math.max(1, ticks.length - 1)) * 100 : ((mins[i] - lo) / Math.max(1, hi - lo)) * 100) + '%'; });
    placeTicks(); addEventListener('resize', placeTicks);
    let ci = -1;
    const update = () => {
      const left = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).scrollPaddingLeft || 0);
      let best = 0, bd = Infinity;
      frames.forEach((f, i) => { const d = Math.abs(f.getBoundingClientRect().left - left); if (d < bd) { bd = d; best = i; } });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = frames.length - 1;
      if (best === ci) return; ci = best;
      frames.forEach((f, i) => f.classList.toggle('is-current', i === best));
      ticks.forEach((t, i) => t.setAttribute('aria-current', String(i === best)));
      if (now) now.textContent = frames[best].dataset.time; if (part) part.textContent = frames[best].dataset.part;
      if (count) count.textContent = `${pad(best + 1)} / ${pad(frames.length)}`;
    };
    const go = (i) => { const f = frames[i]; if (!f) return; track.scrollTo({ left: f.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).scrollPaddingLeft || 0), behavior: reduce ? 'auto' : 'smooth' }); };
    ticks.forEach((t, i) => t.addEventListener('click', () => go(i)));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(ci + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(ci - 1); } });
    update();

    /* Auto-scroll: moves to the next moment every few seconds while the section is on screen,
       pauses while the visitor hovers, touches or drags it, and loops back to the start. */
    const AUTO_MS = 2200;
    let timer = null, paused = false, onScreen = false, dragged = false;
    const next = () => go(ci >= frames.length - 1 ? 0 : ci + 1);
    const tick = () => { clearTimeout(timer); timer = setTimeout(() => { if (onScreen && !paused && !document.hidden) next(); tick(); }, AUTO_MS); };
    new IntersectionObserver((en) => { onScreen = en[0].isIntersecting; }, { threshold: 0.35 }).observe(track);
    track.addEventListener('mouseenter', () => { paused = true; });
    track.addEventListener('mouseleave', () => { paused = false; tick(); });
    track.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    track.addEventListener('touchend', () => { setTimeout(() => { paused = false; tick(); }, 2500); }, { passive: true });
    tick();

    /* Drag to scroll with the mouse (phones already swipe natively). */
    let down = false, startX = 0, startLeft = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; dragged = false; startX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add('is-grabbing');
    });
    addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) dragged = true;
      if (dragged) { track.style.scrollSnapType = 'none'; track.scrollLeft = startLeft - dx; e.preventDefault(); }
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false; track.classList.remove('is-grabbing');
      if (dragged) { track.style.scrollSnapType = ''; requestAnimationFrame(() => { update(); go(ci); }); tick(); }
    });
    track.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
    track.addEventListener('dragstart', (e) => e.preventDefault());
    const lb = $('.nx-lightbox', s);
    if (lb) {
      const img = $('img', lb), cap = $('figcaption', lb), close = $('.nx-lightbox__close', lb);
      let opener;
      frames.forEach((f) => { const b = $('button', f); if (!b) return; b.addEventListener('click', () => { opener = b; img.src = b.dataset.full; img.alt = b.dataset.alt || ''; cap.textContent = b.dataset.caption || ''; lb.classList.add('is-open'); lb.removeAttribute('aria-hidden'); document.body.style.overflow = 'hidden'; close.focus(); }); });
      const shut = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; opener && opener.focus(); };
      close.addEventListener('click', shut); lb.addEventListener('click', (e) => { if (e.target === lb) shut(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lb.classList.contains('is-open')) shut(); });
    }
  });

  /* 9. Filters (rooms by category, journal by tag) */
  $$('[data-nx-filter]').forEach((group) => {
    const scope = group.closest('section') || document;
    const items = $$('[data-cat]', scope), empty = $('[data-nx-empty]', scope);
    $$('button', group).forEach((b) => b.addEventListener('click', () => {
      $$('button', group).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const v = b.dataset.value; let n = 0;
      items.forEach((it) => { const cats = (it.dataset.cat || '').split(',').map((s) => s.trim().toLowerCase()); const show = v === 'all' || cats.includes(String(v).trim().toLowerCase()); it.hidden = !show; it.classList.remove('is-filtered-in'); if (show) { n++; void it.offsetWidth; it.classList.add('is-filtered-in'); } });
      if (empty) empty.hidden = n > 0;
    }));
  });

  /* 10. Chapter links (Experiences page) */
  $$('.nx-chapter-links').forEach((bar) => {
    const links = $$('a', bar), targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
    const spy = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach((t) => spy.observe(t));
  });

  /* 11. Cursor: champagne dot, rings on links and buttons, labelled pill on image cards; photo depth on cards */
  if (fine && !reduce && !inEditor) {
    html.classList.add('nx-has-cursor');
    const c = document.createElement('div'); c.className = 'nx-cursor'; c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<div class="nx-cursor__dot"></div><div class="nx-cursor__pill"><span class="t"></span><b>→</b></div>';
    document.body.appendChild(c);
    const dot = $('.nx-cursor__dot', c), pill = $('.nx-cursor__pill', c), txt = $('.t', c);
    let mx = innerWidth / 2, my = innerHeight / 2, x = mx, y = my, px = mx, py = my, label = '', hovered = null;
    const preview = $('.nx-cursor-preview');
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const state = () => {
      const el = document.elementFromPoint(mx, my);
      if (!el) return;
      const card = el.closest('[data-cursor-label]');
      if (card) {
        if (card.dataset.cursorLabel !== label) { label = card.dataset.cursorLabel; txt.innerHTML = [...label].map((ch, i) => `<span class="l" style="--i:${i}">${ch === ' ' ? '&nbsp;' : ch}</span>`).join(''); }
        c.dataset.state = 'media';
      } else if (el.closest('input, textarea, select, [contenteditable]')) c.dataset.state = 'text';
      else if (el.closest('button, .nx-btn, .nx-header__reserve, [role="button"], summary')) c.dataset.state = 'button';
      else if (el.closest('a')) c.dataset.state = 'link';
      else c.dataset.state = '';
      const cardEl = el.closest('.nx-card');
      if (hovered && hovered !== cardEl) { const im = hovered.querySelector('.nx-media > img'); if (im) { im.style.removeProperty('--dx'); im.style.removeProperty('--dy'); } }
      hovered = cardEl;
      if (cardEl) {
        const r = cardEl.getBoundingClientRect(), im = cardEl.querySelector('.nx-media > img');
        if (im) { const m = .05 * .8; im.style.setProperty('--dx', ((.5 - (mx - r.left) / r.width) * r.width * m).toFixed(1) + 'px'); im.style.setProperty('--dy', ((.5 - (my - r.top) / r.height) * r.height * m).toFixed(1) + 'px'); }
      }
      if (preview) {
        const row = el.closest('[data-preview]');
        if (row) { const src = row.dataset.preview; const pi = preview.querySelector('img'); if (pi.getAttribute('src') !== src) pi.src = src; preview.classList.add('is-on'); }
        else preview.classList.remove('is-on');
      }
    };
    const loop = () => {
      x += (mx - x) * .35; y += (my - y) * .35; px += (mx - px) * .22; py += (my - py) * .22;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      pill.style.transform = `translate3d(${px + 14}px,${py}px,0)`;
      if (preview) preview.style.left = px + 'px', preview.style.top = py + 'px';
      state();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    document.addEventListener('mouseleave', () => { c.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { c.style.opacity = 1; });
  }

  /* Theme editor: re-run reveals for re-rendered sections */
  document.addEventListener('shopify:section:load', (e) => { $$('[data-nx-reveal],[data-nx-image]', e.target).forEach((el) => el.classList.add('is-in')); sizeRooms(); onScroll(); });
  if (inEditor) $$('[data-nx-reveal],[data-nx-image]').forEach((el) => el.classList.add('is-in'));
})();

/* Coffee Town: booking buttons and the booking bar open WhatsApp with a prefilled message. */
(() => {
  const wa = window.nxWA || {};
  const num = String(wa.n || '').replace(/\D/g, '');
  if (!num) return;
  const build = (lines) => 'https://wa.me/' + num + '?text=' + encodeURIComponent([wa.m || ''].concat(lines.filter(Boolean)).join('\n'));
  const fmt = (d) => { if (!d) return ''; const t = new Date(d + 'T00:00:00'); return isNaN(t) ? d : t.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
  document.querySelectorAll('a[href*="via=whatsapp"]').forEach((a) => {
    const u = new URL(a.getAttribute('href'), location.origin);
    const room = u.searchParams.get('room');
    a.href = a.dataset.waText ? ('https://wa.me/' + num + '?text=' + encodeURIComponent(a.dataset.waText)) : build(room ? ['About: ' + room] : []);
    a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-no-transition', '');
  });
  document.querySelectorAll('form.nx-book').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (n) => (f.elements[n] && f.elements[n].value) || '';
      const room = v('room'), anyRoom = f.elements.room && f.elements.room.options[0] ? f.elements.room.options[0].text : '';
      const lines = [room && room !== anyRoom ? 'Stay: ' + room : '', v('arrival') ? 'Check-in: ' + fmt(v('arrival')) : '', v('departure') ? 'Check-out: ' + fmt(v('departure')) : '', v('guests') ? 'Guests: ' + v('guests') : ''];
      window.open(build(lines), '_blank', 'noopener');
    });
  });
})();

/* Coffee Town: the enquiry form sends the details to WhatsApp when a number is set */
(() => {
  const wa = window.nxWA || {};
  const num = String(wa.n || '').replace(/\D/g, '');
  const f = document.getElementById('NxEnquiry');
  if (!num || !f) return;
  const fmt = (d) => { if (!d) return ''; const t = new Date(d + 'T00:00:00'); return isNaN(t) ? d : t.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
  f.addEventListener('submit', (e) => {
    if (!f.checkValidity()) return;
    e.preventDefault();
    const v = (n) => { const el = f.querySelector('[name="contact[' + n + ']"]'); return el ? el.value.trim() : ''; };
    const room = v('room');
    const lines = [wa.m || 'Hi! I would like to book a stay at The Coffee Town.', '',
      'Name: ' + v('name'), v('email') ? 'Email: ' + v('email') : '', v('phone') ? 'Phone: ' + v('phone') : '',
      v('arrival') ? 'Check-in: ' + fmt(v('arrival')) : '', v('departure') ? 'Check-out: ' + fmt(v('departure')) : '',
      v('guests') ? 'Guests: ' + v('guests') : '', room ? 'Stay: ' + room : '', v('body') ? '\n' + v('body') : ''].filter((l, i) => l || i === 1);
    window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();

/* Custom dropdowns and date pickers (booking bar + enquiry form). Panels are placed in <body> so they always open downward and are never clipped. */
(() => {
  const panels = [];
  let current = null;
  const place = () => {
    if (!current) return;
    const r = current.anchor.getBoundingClientRect(), p = current.panel;
    const phone = innerWidth < 600; const w = phone ? innerWidth - 24 : Math.min(Math.max(r.width + 24, current.minW || 0), innerWidth - 24);
    let left = phone ? 12 : Math.min(Math.max(12, r.left - 12), innerWidth - w - 12);
    p.style.width = w + 'px'; p.style.left = left + 'px'; p.style.top = (r.bottom + 12) + 'px';
  };
  const closeCurrent = (focusBack) => { if (!current) return; const c = current; current = null; c.panel.classList.remove('is-open'); c.btn.setAttribute('aria-expanded', 'false'); c.wrap.classList.remove('is-open'); if (focusBack) c.btn.focus(); };
  const openPanel = (c) => { if (current && current !== c) closeCurrent(); if (innerWidth < 600) { const rr = c.anchor.getBoundingClientRect(); const need = rr.bottom + 12 + Math.min(c.panel.scrollHeight || 420, innerHeight * .7); if (need > innerHeight - 12) window.scrollTo(0, window.scrollY + (rr.top - 96)); } current = c; c.onOpen && c.onOpen(); c.wrap.classList.add('is-open'); c.btn.setAttribute('aria-expanded', 'true'); place(); requestAnimationFrame(() => c.panel.classList.add('is-open')); };
  addEventListener('scroll', place, { passive: true, capture: true });
  addEventListener('resize', place);
  document.addEventListener('mousedown', (e) => { if (current && !e.target.closest('.nx-pop') && !current.wrap.contains(e.target)) closeCurrent(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) closeCurrent(true); });
  const mk = (tag, cls, txt) => { const el = document.createElement(tag); if (cls) el.className = cls; if (txt != null) el.textContent = txt; return el; };
  const labelFor = (el, btn) => { if (!el.id) return; const lab = document.querySelector('label[for="' + el.id + '"]'); if (lab) { lab.addEventListener('click', (e) => { e.preventDefault(); btn.click(); }); btn.setAttribute('aria-label', lab.textContent.trim()); } };

  /* Dropdowns */
  document.querySelectorAll('.nx-book select, .nx-field select').forEach((sel) => {
    const wrap = mk('div', 'nx-select'), btn = mk('button', 'nx-select__btn'), val = mk('span', 'nx-select__value');
    btn.type = 'button'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); btn.appendChild(val);
    const panel = mk('ul', 'nx-pop nx-pop--list'); panel.setAttribute('role', 'listbox');
    const opts = [...sel.options].map((o, i) => { const li = mk('li', null, o.text); li.setAttribute('role', 'option'); li.addEventListener('click', () => { choose(i); closeCurrent(true); }); panel.appendChild(li); return li; });
    let active = sel.selectedIndex;
    const paint = () => { val.textContent = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : ''; opts.forEach((li, i) => { li.setAttribute('aria-selected', String(i === sel.selectedIndex)); li.classList.toggle('is-active', i === active); }); };
    const choose = (i) => { sel.selectedIndex = i; active = i; sel.dispatchEvent(new Event('change', { bubbles: true })); paint(); };
    const c = { wrap, btn, panel, anchor: wrap, minW: 220, onOpen: () => { active = sel.selectedIndex; paint(); } };
    btn.addEventListener('click', () => (current === c ? closeCurrent() : openPanel(c)));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (current !== c) { openPanel(c); return; } active = Math.max(0, Math.min(opts.length - 1, active + (e.key === 'ArrowDown' ? 1 : -1))); paint(); opts[active].scrollIntoView({ block: 'nearest' }); }
      else if ((e.key === 'Enter' || e.key === ' ') && current === c) { e.preventDefault(); choose(active); closeCurrent(true); }
      else if (e.key === 'Tab') closeCurrent();
    });
    sel.addEventListener('change', paint);
    labelFor(sel, btn);
    sel.classList.add('nx-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    sel.parentNode.insertBefore(wrap, sel); wrap.append(btn, sel); document.body.appendChild(panel); paint();
  });

  /* Date pickers */
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = (s) => { if (!s) return null; const [y, m, d] = s.split('-').map(Number); return y ? new Date(y, m - 1, d) : null; };
  const nice = (s) => { const d = parse(s); return d ? d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const pickers = [];
  document.querySelectorAll('.nx-book input[type="date"], .nx-field input[type="date"]').forEach((inp) => {
    const wrap = mk('div', 'nx-select nx-date'), btn = mk('button', 'nx-select__btn'), val = mk('span', 'nx-select__value');
    btn.type = 'button'; btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false'); btn.appendChild(val);
    const panel = mk('div', 'nx-pop nx-pop--cal'); panel.setAttribute('role', 'dialog');
    const head = mk('div', 'nx-cal__head'), prev = mk('button', 'nx-cal__nav', '‹'), next = mk('button', 'nx-cal__nav', '›'), title = mk('p', 'nx-cal__title');
    prev.type = next.type = 'button'; prev.setAttribute('aria-label', 'Previous month'); next.setAttribute('aria-label', 'Next month');
    head.append(prev, title, next);
    const dow = mk('div', 'nx-cal__dow'); ['M','T','W','T','F','S','S'].forEach((d) => dow.appendChild(mk('span', null, d)));
    const grid = mk('div', 'nx-cal__grid');
    const foot = mk('div', 'nx-cal__foot'), clear = mk('button', 'nx-cal__clear', 'Clear'); clear.type = 'button'; foot.appendChild(clear);
    panel.append(head, dow, grid, foot);
    const isOut = /depart|out/i.test(inp.name + inp.id);
    const self = { inp, isOut, btn, view: null };
    pickers.push(self);
    const partner = () => pickers.find((p) => p !== self && p.inp.form === inp.form && p.isOut !== isOut);
    const minDate = () => { if (!isOut) return today; const p = partner(); const d = p && parse(p.inp.value); if (!d) return today; const n = new Date(d); n.setDate(n.getDate() + 1); return n; };
    const paintBtn = () => { val.textContent = inp.value ? nice(inp.value) : (inp.getAttribute('placeholder') || 'Add date'); wrap.classList.toggle('is-empty', !inp.value); };
    const render = () => {
      const v = self.view; title.textContent = MONTHS[v.getMonth()] + ' ' + v.getFullYear();
      const first = new Date(v.getFullYear(), v.getMonth(), 1), start = (first.getDay() + 6) % 7, days = new Date(v.getFullYear(), v.getMonth() + 1, 0).getDate();
      const min = minDate(), sel = parse(inp.value), p = partner(), other = p && parse(p.inp.value);
      const a = isOut ? other : sel, b = isOut ? sel : other;
      prev.disabled = new Date(v.getFullYear(), v.getMonth(), 1) <= new Date(today.getFullYear(), today.getMonth(), 1);
      grid.innerHTML = '';
      for (let i = 0; i < start; i++) grid.appendChild(mk('span'));
      for (let d = 1; d <= days; d++) {
        const dt = new Date(v.getFullYear(), v.getMonth(), d), b2 = mk('button', 'nx-cal__day', d); b2.type = 'button';
        if (dt < min) b2.disabled = true;
        if (sel && +dt === +sel) b2.classList.add('is-selected');
        if (+dt === +today) b2.classList.add('is-today');
        if (a && b && dt > a && dt < b) b2.classList.add('is-range');
        if ((a && +dt === +a) || (b && +dt === +b)) b2.classList.add('is-edge');
        b2.addEventListener('click', () => {
          inp.value = iso(dt); inp.dispatchEvent(new Event('change', { bubbles: true })); paintBtn();
          const p2 = partner();
          if (!isOut && p2) { const o = parse(p2.inp.value); if (o && o <= dt) { p2.inp.value = ''; p2.inp.dispatchEvent(new Event('change')); } closeCurrent(); setTimeout(() => p2.btn.click(), 120); }
          else closeCurrent(true);
        });
        grid.appendChild(b2);
      }
    };
    const c = { wrap, btn, panel, anchor: wrap, minW: 320, onOpen: () => { const d = parse(inp.value) || minDate(); self.view = new Date(d.getFullYear(), d.getMonth(), 1); render(); } };
    prev.addEventListener('click', () => { self.view.setMonth(self.view.getMonth() - 1); render(); });
    next.addEventListener('click', () => { self.view.setMonth(self.view.getMonth() + 1); render(); });
    clear.addEventListener('click', () => { inp.value = ''; inp.dispatchEvent(new Event('change', { bubbles: true })); paintBtn(); closeCurrent(true); });
    btn.addEventListener('click', () => (current === c ? closeCurrent() : openPanel(c)));
    inp.addEventListener('change', paintBtn);
    labelFor(inp, btn);
    inp.classList.add('nx-native'); inp.tabIndex = -1; inp.setAttribute('aria-hidden', 'true');
    inp.parentNode.insertBefore(wrap, inp); wrap.append(btn, inp); document.body.appendChild(panel); paintBtn();
  });
  window.addEventListener('load', () => document.querySelectorAll('.nx-native').forEach((s) => s.dispatchEvent(new Event('change'))));
})();
