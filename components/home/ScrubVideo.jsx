'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: the estate video follows the scroll (no sound, no scroll blocking).
  The page always scrolls freely (Lenis smooth scrolling on laptops). While this section is on screen the
  video simply shows the moment that matches the scroll position: scroll down → it moves forward,
  scroll up → it rewinds, stop → it stops. The video is encoded with every frame stored complete
  (all keyframes), so jumping to any moment is instant and smooth.
  Scenes (client update 8 Dec): the house by day → the same house at night → our golden emblem. The coffee powder
  scene moved out of the film to the coffee card after "Our story" (StackCards). Earlier: day → night → coffee cherries
  → our golden emblem. The misty plantation and sunrise hills scenes were removed at the client's request.
*/
const SRC = '/assets/ct-estate-scrub.mp4';
const SRC_PHONE = '/assets/ct-estate-scrub-m.mp4'; // tall version: the whole building fits, blurred scene above and below
const D = 9.95;         // video length (s)
const FILM_END = 0.84;  // the video plays over this share of the scroll; the emblem finale uses the rest
// captions: [start, end] in scroll progress
const CAPS = [[0, 0.3], [0.44, 0.84]];

export default function ScrubVideo() {
  const secRef = useRef(null);
  const vidRef = useRef(null);
  const capRefs = useRef([]);
  const finRef = useRef(null);
  const dayRef = useRef(null);   // phones: two real photos crossfade instead of the video (much lighter, follows the finger)
  const nightRef = useRef(null);
  const brandShadeRef = useRef(null); // dark shade behind 'Moonlit Homestay', fades with the first caption

  useEffect(() => {
    const sec = secRef.current, vid = vidRef.current;
    if (!sec || !vid) return;
    vid.muted = true; vid.playsInline = true;
    let target = 0, cur = 0, shown = -1, raf = 0, alive = true;
    // phones get the tall version so the building is not cut off at the sides
    // any screen narrower than it is wide (phones, narrow windows) gets the tall version; switches live on resize
    const mq = window.matchMedia('(max-aspect-ratio: 1/1)');
    let photo = false;
    const pick = () => {
      photo = mq.matches;
      sec.classList.toggle('is-photo', photo);
      if (photo) { if (vid.getAttribute('src')) { vid.removeAttribute('src'); vid.load(); } return; }
      const want = SRC;
      if (vid.getAttribute('src') === want) return;
      const keep = vid.currentTime || 0;
      vid.setAttribute('src', want);
      vid.load();
      vid.addEventListener('loadedmetadata', () => { try { vid.currentTime = keep; } catch (e) {} shown = -1; }, { once: true });
    };
    pick();
    if (mq.addEventListener) mq.addEventListener('change', pick); else mq.addListener(pick);
    // some phones (iPhone) only load a video once it has been asked to play: start it and pause straight away
    if (!photo) {
      const p0 = vid.play();
      if (p0 && p0.then) p0.then(() => vid.pause()).catch(() => {});
      else vid.pause();
    }
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const ease = (t) => t * t * (3 - 2 * t);

    const progress = () => {
      const r = sec.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      return run > 0 ? clamp(-r.top / run) : 0;
    };

    // follow the scroll: ease the video time toward the scroll's time, and only ask for a new frame when the
    // previous one has been shown (never pile up requests, which is what causes stutter)
    const loop = () => {
      raf = 0;
      if (!alive) return;
      cur += (target - cur) * 0.25;
      if (Math.abs(target - cur) < 0.002) cur = target;
      if (!vid.seeking && Math.abs(cur - shown) > 0.012 && vid.readyState >= 1) {
        shown = cur;
        try { vid.currentTime = cur; } catch (e) {}
      }
      if (cur !== target || Math.abs(cur - shown) > 0.012) raf = requestAnimationFrame(loop);
    };
    vid.addEventListener('seeked', () => { if (!raf && Math.abs(cur - shown) > 0.012) raf = requestAnimationFrame(loop); });

    const overlays = (p) => {
      capRefs.current.forEach((el, i) => {
        if (!el) return;
        const [a, b] = CAPS[i];
        const e = (b - a) * 0.3;
        const o = i === 0 ? clamp((b - p) / (b * 0.5)) : p <= a || p >= b ? 0 : p < a + e ? (p - a) / e : p > b - e ? (b - p) / e : 1;
        const eo = ease(o);
        if (i === 0 && brandShadeRef.current) brandShadeRef.current.style.opacity = eo.toFixed(3);
        el.style.opacity = eo.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - eo) * 24).toFixed(1)}px, 0)`;
      });
      if (finRef.current) finRef.current.classList.toggle('is-on', p >= FILM_END + 0.02);
    };

    const update = () => {
      const p = progress();
      target = clamp(p / FILM_END) * D;
      overlays(p);
      if (photo) {
        const f = clamp(p / FILM_END);
        const n = ease(clamp((f - 0.3) / 0.3)); // day → night
        const z = (1 + 0.08 * f).toFixed(4);
        if (nightRef.current) nightRef.current.style.opacity = n.toFixed(3);
        if (dayRef.current) dayRef.current.style.transform = `scale(${z})`;
        if (nightRef.current) nightRef.current.style.transform = `scale(${z})`;
      }
      const r = sec.getBoundingClientRect();
      document.documentElement.classList.toggle('ct-on-film', r.top <= 1 && r.bottom > window.innerHeight * 0.6);
      if (!raf && !photo) raf = requestAnimationFrame(loop);
    };

    vid.addEventListener('loadedmetadata', update);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (mq.removeEventListener) mq.removeEventListener('change', pick); else mq.removeListener(pick);
      document.documentElement.classList.remove('ct-on-film');
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const cap = (i) => (el) => { capRefs.current[i] = el; };

  return (
    <section className="ct-sv" ref={secRef} id="top" aria-label="The Coffee Town: a journey through the estate">
      <div className="ct-sv__stage">
        <video className="ct-sv__video" ref={vidRef} muted playsInline preload="auto" aria-hidden="true" />
        <img className="ct-sv__photo" ref={dayRef} src="/images/hero-day-m.jpg" alt="" aria-hidden="true" decoding="async" />
        <img className="ct-sv__photo" ref={nightRef} src="/images/hero-night-m.jpg" alt="" aria-hidden="true" decoding="async" style={{ opacity: 0 }} />
        <div className="ct-vs__shade" aria-hidden="true" />
        <div className="ct-sv__brandshade" ref={brandShadeRef} aria-hidden="true" />

        <div className="ct-sv__cap" ref={cap(0)} style={{ opacity: 1 }}>
          <p className="nx-eyebrow">A family homestay · Chikmagalur</p>
          <h1 className="ct-sv__brand"><span className="visually-hidden">The Coffee Town — </span>Moonlit Homestay</h1>
          <p className="ct-sv__motto">“In the world of <strong>CHAOS</strong>, enjoy nature, enjoy peace.”</p>
          <p className="ct-film__cue"><span>Scroll to explore</span><i aria-hidden="true" /></p>
        </div>
        <div className="ct-sv__cap" ref={cap(1)}>
          <p className="nx-eyebrow">Evenings at the homestay</p>
          <h2 className="nx-display">Golden evenings, <em>moonlit nights.</em></h2>
        </div>
        <div className="ct-vs__finale" ref={finRef}>
          <div className="ct-pj__layer ct-sf__emblem">
            <img className="ct-sf__emblem-bg" src="/images/ct-scene-emblem.webp" alt="" aria-hidden="true" />
            <picture>
              <source media="(max-aspect-ratio: 4/5)" srcSet="/images/ct-scene-emblem-m.webp" />
              <img className="ct-pj__img" src="/images/ct-scene-emblem.webp" alt="The Coffee Town golden emblem" loading="lazy" decoding="async" />
            </picture>
          </div>
          <div className="ct-pj__cap ct-sf__end">
            <div className="ct-pj__actions">
              <a className="nx-btn" href="/pages/contact?via=whatsapp">Book your stay</a>
              <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the rooms</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
