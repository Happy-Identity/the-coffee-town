'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';

/*
  1. Starts the home hero video only after the preloader has finished, from the first frame.
  2. Loads the theme's animation script (public/assets/nx.js, copied unchanged from Shopify)
     after React has finished, so the script and React never fight over the page.
*/
/*
  Home hero video:
  - First play: starts after the preloader, from the very beginning (the reel's opening text
    "In the world of CHAOS..." and the page-turn). The site's own hero text stays hidden until
    the page-turn is finished (INTRO_END), then fades in.
  - Every replay: skips the opening text and loops from INTRO_END.
*/
const INTRO_END = 4.85; // seconds into the video where the opening text + page-turn are finished

function startHeroVideo() {
  const video = document.querySelector('[data-hero-video]');
  const hero = video && video.closest('.nx-hero');
  if (!video) return;
  let revealed = false;
  const reveal = () => { if (!revealed) { revealed = true; hero && hero.classList.remove('ct-intro'); } };

  video.muted = true; // browsers only autoplay muted videos

  // Phones / tall screens get their own video (the house first, no text intro):
  // show the hero text straight away and simply loop the whole clip.
  const isPhoneVideo = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
  if (isPhoneVideo) {
    video.poster = '/images/hero-poster-mobile.jpg';
    video.loop = true;
    reveal();
  } else {
    video.addEventListener('timeupdate', () => { if (video.currentTime >= INTRO_END) reveal(); });
    video.addEventListener('ended', () => { video.currentTime = INTRO_END; video.play?.().catch(() => {}); });
  }

  const play = () => {
    video.currentTime = 0;
    const p = video.play?.();
    if (p && p.catch) p.catch(reveal);                         // video blocked: show the text straight away
    setTimeout(reveal, (INTRO_END + 2.5) * 1000);              // safety net on slow connections
  };
  const html = document.documentElement;
  if (!html.classList.contains('nx-loading')) { play(); return; }
  // Preloader still showing: wait until it removes the "nx-loading" class, then play.
  const watcher = new MutationObserver(() => {
    if (!html.classList.contains('nx-loading')) { watcher.disconnect(); play(); }
  });
  watcher.observe(html, { attributes: true, attributeFilter: ['class'] });
}


/* Smooth scrolling on laptops and desktops (the page glides and eases to a stop).
   Phones and tablets keep their own natural touch scrolling. */
// Navbar: visible while scrolling down, hides when scrolling back up a little, always visible near the top
function startNavDirection() {
  if (window.__ctNavDir) return;
  window.__ctNavDir = true;
  const root = document.documentElement;
  let last = window.scrollY, acc = 0;
  const onScroll = () => {
    const y = window.scrollY, d = y - last;
    last = y;
    const header = document.querySelector('.nx-header');
    if (y < 120 || (header && header.classList.contains('is-open')) || root.classList.contains('nx-menu-open')) { root.classList.remove('ct-nav-hide'); acc = 0; return; }
    if ((d > 0 && acc < 0) || (d < 0 && acc > 0)) acc = 0;
    acc += d;
    if (acc > 6) root.classList.remove('ct-nav-hide');      // scrolling down → show
    else if (acc < -24) root.classList.add('ct-nav-hide');  // scrolled back up a little → hide
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

function startSmoothScroll() {
  if (window.__ctLenis || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  window.__ctLenis = lenis;
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  // keep the lightbox / menu scroll locks working
  new MutationObserver(() => {
    const locked = document.body.style.overflow === 'hidden' || document.documentElement.classList.contains('nx-menu-open');
    locked ? lenis.stop() : lenis.start();
  }).observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
}

/* Scroll reveals for every page: headings, text, buttons and photos slide up and fade in,
   one after another, as each section enters the screen. Sections that already have their
   own animation (hero, Stay/Coffee reveal, theme reveals) are left alone. */
function startScrollReveals() {
  const main = document.querySelector('main') || document.body;
  const SKIP = '.nx-hero, .ct-sv, .ct-vs, .ct-scn, .ct-vf, .ct-film, .ct-open, .ct-say, .ct-pj, .ct-signoff, .ct-ex, .ct-reveal, .ct-scene, .ct-stack, .nx-lightbox, [data-nx-reveal], [data-nx-image], .nx-menu, header';
  const targets = [];
  const add = (el, kind) => {
    if (el.closest(SKIP) || el.classList.contains('ct-rv') || el.closest('.ct-rv')) return;
    el.classList.add('ct-rv', kind); targets.push(el);
  };
  const scopes = [main, document.querySelector('footer')].filter(Boolean);
  scopes.forEach((sc) => {
    sc.querySelectorAll('.nx-media, figure:not(.nx-frame):not(.nx-quote-slide)').forEach((el) => add(el, 'ct-rv--img'));
    sc.querySelectorAll('h1, h2, h3, .nx-eyebrow, .nx-meta, p, li, .nx-btn, .nx-arrowlink, .nx-h3, details, dl > div, form').forEach((el) => add(el, 'ct-rv--up'));
  });
  // stagger items that share a parent
  const groups = new Map();
  targets.forEach((el) => { const k = el.parentElement; const i = groups.get(k) || 0; el.style.setProperty('--rv-i', Math.min(i, 6)); groups.set(k, i + 1); });
  // Scroll-linked reveals: they play as an element comes up into view and play in reverse
  // when you scroll back up and it drops out of view again.
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('ct-rv-in');
      else if (e.boundingClientRect.top > 0) e.target.classList.remove('ct-rv-in');
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  targets.forEach((el) => io.observe(el));

  // Continuous scroll effects, tied to the scroll position (forward on the way down, backward on the way up)
  const imgs = targets.filter((el) => el.classList.contains('ct-rv--img'))
    .map((el) => ({ el, img: el.querySelector('img, video'), all: el.querySelectorAll('img, video') }))
    .filter((o) => o.img && !o.el.closest('footer, [data-nx-parallax]') && !o.el.querySelector('[data-nx-parallax]'));
  imgs.forEach((o) => { o.el.classList.add('ct-par'); o.amp = 1; });
  // the template's own photos (gallery, rooms, bands) get a lighter version of the same drift
  main.querySelectorAll('.nx-media').forEach((el) => {
    if (el.classList.contains('ct-par') || el.closest('.nx-hero, .ct-scene, .ct-stack, .nx-day__track, .nx-lightbox, [data-nx-parallax], footer') || el.querySelector('[data-nx-parallax]')) return;
    const img = el.querySelector('img'); if (!img) return;
    el.classList.add('ct-par', 'ct-par--soft'); imgs.push({ el, img, all: el.querySelectorAll('img'), amp: 0.55 });
  });
  const heroMedia = document.querySelector('.nx-hero__media');
  const heroCopy = document.querySelector('.nx-hero__word');
  let ticking = false;
  const frame = () => {
    ticking = false;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const amp = vw < 700 ? 0.05 : 0.09;
    imgs.forEach((o) => {
      const { el } = o;
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const c = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 … 1 while it crosses the screen
      const t = `0 ${(-c * amp * o.amp * 100).toFixed(2)}%`;
      o.all.forEach((m) => { m.style.translate = t; });
    });
    if (heroMedia) {
      const p = Math.min(1, Math.max(0, window.scrollY / vh));
      heroMedia.style.transform = `translate3d(0, ${(p * 22).toFixed(2)}%, 0) scale(${(1 + p * 0.12).toFixed(4)})`;
      if (heroCopy) heroCopy.style.translate = `0 ${(-p * 18).toFixed(2)}vh`;
    }
  };
  // a quick flick can jump right past an item; reset anything that is now below the screen so it plays again
  let sweepT = 0;
  const sweep = () => {
    sweepT = 0;
    const vh = window.innerHeight;
    document.querySelectorAll('.ct-rv-in, [data-nx-reveal].is-in, [data-nx-image].is-in').forEach((el) => {
      if (el.closest('.nx-hero')) return;
      if (el.getBoundingClientRect().top > vh) el.classList.remove('ct-rv-in', 'is-in');
    });
  };
  // thin gold progress line at the top: fills as you scroll down, empties as you scroll up
  let bar = document.querySelector('.ct-progress');
  if (!bar) { bar = document.createElement('div'); bar.className = 'ct-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar); }
  const drawBar = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4) : 0})`;
  };
  const onScroll = () => {
    drawBar();
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    if (!sweepT) sweepT = setTimeout(sweep, 150);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
  drawBar();
  document.documentElement.classList.add('ct-rv-ready');
}

export default function ThemeScripts() {
  useEffect(() => {
    if (window.__nxLoaded) return;
    window.__nxLoaded = true;
    startHeroVideo();
    startSmoothScroll();
    startNavDirection();
    startScrollReveals();
    // Any other autoplay videos: make sure they are muted so browsers allow them to play.
    document.querySelectorAll('video[autoplay]').forEach((v) => { v.muted = true; v.play?.().catch(() => {}); });
    ['/assets/nx.js', '/assets/forms.js'].forEach((src) => {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      document.body.appendChild(s);
    });
  }, []);
  return null;
}
