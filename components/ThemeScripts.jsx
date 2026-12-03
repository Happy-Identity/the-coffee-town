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
function startSmoothScroll() {
  if (window.__ctLenis || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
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
  const SKIP = '.nx-hero, .ct-reveal, .nx-lightbox, [data-nx-reveal], [data-nx-image], .nx-menu, header';
  const targets = [];
  const add = (el, kind) => {
    if (el.closest(SKIP) || el.classList.contains('ct-rv') || el.closest('.ct-rv')) return;
    el.classList.add('ct-rv', kind); targets.push(el);
  };
  const scopes = [main, document.querySelector('footer')].filter(Boolean);
  scopes.forEach((sc) => {
    sc.querySelectorAll('.nx-media, figure:not(.nx-frame)').forEach((el) => add(el, 'ct-rv--img'));
    sc.querySelectorAll('h1, h2, h3, .nx-eyebrow, .nx-meta, p, li, .nx-btn, .nx-arrowlink, .nx-h3, details, dl > div, form').forEach((el) => add(el, 'ct-rv--up'));
  });
  // stagger items that share a parent
  const groups = new Map();
  targets.forEach((el) => { const k = el.parentElement; const i = groups.get(k) || 0; el.style.setProperty('--rv-i', Math.min(i, 6)); groups.set(k, i + 1); });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('ct-rv-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  targets.forEach((el) => io.observe(el));
  // safety net for very fast scrolling: anything already scrolled past is always shown
  let queued = false;
  const sweep = () => {
    queued = false;
    const vh = window.innerHeight;
    const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
    const limit = atEnd ? vh : vh * 0.9;
    targets.forEach((el) => { if (!el.classList.contains('ct-rv-in') && el.getBoundingClientRect().top < limit) { el.classList.add('ct-rv-in'); io.unobserve(el); } });
  };
  window.addEventListener('scroll', () => { if (!queued) { queued = true; setTimeout(sweep, 120); } }, { passive: true });
  document.documentElement.classList.add('ct-rv-ready');
}

export default function ThemeScripts() {
  useEffect(() => {
    if (window.__nxLoaded) return;
    window.__nxLoaded = true;
    startHeroVideo();
    startSmoothScroll();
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
