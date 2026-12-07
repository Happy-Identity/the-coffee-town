'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: the estate video follows the scroll (no sound, no scroll blocking).
  The page always scrolls freely (Lenis smooth scrolling on laptops). While this section is on screen the
  video simply shows the moment that matches the scroll position: scroll down → it moves forward,
  scroll up → it rewinds, stop → it stops. The video is encoded with every frame stored complete
  (all keyframes), so jumping to any moment is instant and smooth.
  Scenes (rendered from the client's sharp stills): coffee cherries → sunrise over the hills → the misty valley →
  the house by day → the same house at night → our golden emblem.
*/
const SRC = '/assets/ct-estate-scrub.mp4';
const SRC_PHONE = '/assets/ct-estate-scrub-m.mp4'; // tall version: the whole building fits, blurred scene above and below
const D = 9.95;         // video length (s)
const FILM_END = 0.84;  // the video plays over this share of the scroll; the emblem finale uses the rest
// captions: [start, end] in scroll progress
const CAPS = [[0, 0.13], [0.19, 0.32], [0.36, 0.48], [0.52, 0.64], [0.7, 0.84]];

export default function ScrubVideo() {
  const secRef = useRef(null);
  const vidRef = useRef(null);
  const capRefs = useRef([]);
  const finRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current, vid = vidRef.current;
    if (!sec || !vid) return;
    vid.muted = true; vid.playsInline = true;
    let target = 0, cur = 0, shown = -1, raf = 0, alive = true;
    // phones get the tall version so the building is not cut off at the sides
    // any screen narrower than it is wide (phones, narrow windows) gets the tall version; switches live on resize
    const mq = window.matchMedia('(max-aspect-ratio: 1/1)');
    const pick = () => {
      const want = mq.matches ? SRC_PHONE : SRC;
      if (vid.getAttribute('src') === want) return;
      const keep = vid.currentTime || 0;
      vid.setAttribute('src', want);
      vid.load();
      vid.addEventListener('loadedmetadata', () => { try { vid.currentTime = keep; } catch (e) {} shown = -1; }, { once: true });
    };
    pick();
    if (mq.addEventListener) mq.addEventListener('change', pick); else mq.addListener(pick);
    // some phones (iPhone) only load a video once it has been asked to play: start it and pause straight away
    const p0 = vid.play();
    if (p0 && p0.then) p0.then(() => vid.pause()).catch(() => {});
    else vid.pause();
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
        el.style.opacity = eo.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - eo) * 24).toFixed(1)}px, 0)`;
      });
      if (finRef.current) finRef.current.classList.toggle('is-on', p >= FILM_END + 0.02);
    };

    const update = () => {
      const p = progress();
      target = clamp(p / FILM_END) * D;
      overlays(p);
      const r = sec.getBoundingClientRect();
      document.documentElement.classList.toggle('ct-on-film', r.top <= 1 && r.bottom > window.innerHeight * 0.6);
      if (!raf) raf = requestAnimationFrame(loop);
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
        <div className="ct-vs__shade" aria-hidden="true" />

        <div className="ct-sv__cap" ref={cap(0)} style={{ opacity: 1 }}>
          <p className="nx-eyebrow">A 4th-generation coffee estate · Chikmagalur</p>
          <h1 className="nx-display"><span className="visually-hidden">The Coffee Town — </span>Grown on the slopes of <em>Mullayanagiri.</em></h1>
          <p className="ct-film__cue"><span>Scroll to explore</span><i aria-hidden="true" /></p>
        </div>
        <div className="ct-sv__cap" ref={cap(1)}>
          <p className="nx-eyebrow">Into the estate</p>
          <h2 className="nx-display">Arabica at 3,400 ft, <em>wrapped in morning mist.</em></h2>
        </div>
        <div className="ct-sv__cap" ref={cap(2)}>
          <p className="nx-eyebrow">Walk the plantation</p>
          <h2 className="nx-display">Trails through the coffee, <em>mist on every slope.</em></h2>
        </div>
        <div className="ct-sv__cap" ref={cap(3)}>
          <p className="nx-eyebrow">Your home on the estate</p>
          <h2 className="nx-display">A two-storey family house, <em>right in the plantation.</em></h2>
        </div>
        <div className="ct-sv__cap" ref={cap(4)}>
          <p className="nx-eyebrow">Evening on the estate</p>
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
