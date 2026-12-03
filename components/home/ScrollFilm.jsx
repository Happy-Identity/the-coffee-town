'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: scroll-controlled film, Apple style.
  Every frame of the smooth estate shots (misty house → second angle → camera tilts up to the moon)
  is drawn on a canvas. The scroll position sets the frame: scroll down plays forward, scroll up rewinds,
  stop and it holds. The frame glides toward the scroll position (smoothing), so a fast flick never jumps.
*/
const SETS = {
  d: { dir: '/assets/film/d/', count: 180 },
  m: { dir: '/assets/film/m/', count: 176 },
};

// caption timing, as a share of the scroll through the section
const CHAPTERS = [
  [0.0, 0.14],
  [0.18, 0.44],
  [0.52, 0.72],
  [0.8, 1.01],
];

export default function ScrollFilm() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const chapterRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    const set = window.matchMedia('(max-aspect-ratio: 4/5)').matches ? SETS.m : SETS.d;
    const n = set.count;
    const frames = new Array(n);
    let drawn = -1;
    let cur = 0;          // frame currently shown (fractional while gliding)
    let target = 0;       // frame the scroll position asks for
    let running = false;
    let alive = true;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      drawn = -1;
    };
    const ready = (i) => frames[i] && frames[i].complete && frames[i].naturalWidth;
    const draw = (i) => {
      let k = -1;
      for (let d = 0; d < n && k < 0; d++) { if (ready(i - d)) k = i - d; else if (ready(i + d)) k = i + d; }
      if (k < 0 || k === drawn) return;
      drawn = k;
      const im = frames[k], cw = canvas.width, ch = canvas.height;
      const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      const w = im.naturalWidth * s, h = im.naturalHeight * s;
      ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    const clamp = (v) => Math.min(1, Math.max(0, v));
    const progress = () => {
      const r = section.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      return run > 0 ? clamp(-r.top / run) : 0;
    };
    const fade = (p, a, b) => {
      const e = (b - a) * 0.28;
      if (p <= a || p >= b) return 0;
      if (p < a + e) return (p - a) / e;
      if (p > b - e) return (b - p) / e;
      return 1;
    };
    const captions = (p) => {
      chapterRefs.current.forEach((el, i) => {
        if (!el) return;
        const [a, b] = CHAPTERS[i];
        const o = i === 0 ? clamp(1 - p / b) : fade(p, a, b);
        const e = o * o * (3 - 2 * o);
        el.style.opacity = e.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - e) * 26).toFixed(1)}px, 0)`;
        el.style.pointerEvents = e > 0.5 ? 'auto' : 'none';
      });
      section.style.setProperty('--film-p', p.toFixed(4));
    };

    const tick = () => {
      if (!alive) return;
      cur += (target - cur) * 0.16;
      if (Math.abs(target - cur) < 0.04) cur = target;
      draw(Math.round(cur));
      if (cur !== target) requestAnimationFrame(tick); else running = false;
    };
    const update = () => {
      const p = progress();
      target = p * (n - 1);
      captions(p);
      if (!running) { running = true; requestAnimationFrame(tick); }
    };

    // first frame at once, then the rest in order, a few at a time
    const load = (i) => new Promise((res) => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = im.onerror = () => { res(); if (alive && Math.abs(i - Math.round(cur)) < 3) { drawn = -1; draw(Math.round(cur)); } };
      im.src = `${set.dir}${String(i + 1).padStart(3, '0')}.webp`;
      frames[i] = im;
    });
    (async () => {
      await load(0);
      let next = 1;
      const worker = async () => { while (alive && next < n) { const i = next++; await load(i); } };
      await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
    })();

    size();
    cur = target = progress() * (n - 1);
    update();
    window.addEventListener('scroll', update, { passive: true });
    const onResize = () => { size(); update(); };
    window.addEventListener('resize', onResize);
    return () => {
      alive = false;
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const ch = (i) => (el) => { chapterRefs.current[i] = el; };

  return (
    <section className="ct-film" ref={sectionRef} id="top" aria-label="The Coffee Town: a journey through the estate">
      <div className="ct-film__stage">
        <canvas className="ct-film__canvas" ref={canvasRef} aria-hidden="true" />
        <div className="ct-film__shade" aria-hidden="true" />

        <div className="ct-film__chapter ct-film__chapter--start" ref={ch(0)}>
          <p className="nx-eyebrow">A 4th-generation coffee estate · Chikmagalur</p>
          <h1 className="nx-display">
            <span className="visually-hidden">The Coffee Town — </span>Brewed in the hills.
          </h1>
          <p className="ct-film__cue"><span>Scroll to explore</span><i aria-hidden="true" /></p>
        </div>

        <div className="ct-film__chapter" ref={ch(1)}>
          <p className="nx-eyebrow">Into the estate</p>
          <h2 className="nx-display">Arabica at 3,400 ft, <em>wrapped in morning mist.</em></h2>
        </div>

        <div className="ct-film__chapter" ref={ch(2)}>
          <p className="nx-eyebrow">Your home on the estate</p>
          <h2 className="nx-display">A two-storey family house, <em>right in the plantation.</em></h2>
        </div>

        <div className="ct-film__chapter" ref={ch(3)}>
          <p className="nx-eyebrow">Mullayanagiri · Chikmagalur</p>
          <h2 className="nx-display"><em>Best under moonlight.</em></h2>
          <div className="ct-film__actions">
            <a className="nx-btn" href="/pages/contact?via=whatsapp">Book your stay</a>
            <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the rooms</a>
          </div>
        </div>

        <div className="ct-film__bar" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
