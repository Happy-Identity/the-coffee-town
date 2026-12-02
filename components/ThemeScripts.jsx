'use client';
import { useEffect } from 'react';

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

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { reveal(); return; }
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

export default function ThemeScripts() {
  useEffect(() => {
    if (window.__nxLoaded) return;
    window.__nxLoaded = true;
    startHeroVideo();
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
