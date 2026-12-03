'use client';
import { useEffect, useRef } from 'react';

/*
  Scroll-controlled film (demo).
  The estate reel is cut into still frames (public/assets/film). The page holds still while you scroll,
  and the scroll position picks the frame: scroll down and the film plays forward, scroll up and it rewinds,
  stop and it pauses. Text chapters fade in and out at set points of the journey.
*/
const SETS = {
  d: { dir: '/assets/film/d/', count: 103 },
  m: { dir: '/assets/film/m/', count: 98 },
};

// [start, end] of each chapter, as a share of the whole scroll through the section
const CHAPTERS = [
  [0.0, 0.1],
  [0.38, 0.62],
  [0.66, 0.84],
  [0.87, 1.01],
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
    const frames = new Array(set.count);
    const pad = (n) => String(n).padStart(3, '0');
    let current = -1;
    let alive = true;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      current = -1;
    };

    const draw = (i) => {
      // use the nearest frame that has finished loading
      let k = i;
      for (let d = 0; d < set.count; d++) {
        if (frames[i - d] && frames[i - d].complete && frames[i - d].naturalWidth) { k = i - d; break; }
        if (frames[i + d] && frames[i + d].complete && frames[i + d].naturalWidth) { k = i + d; break; }
      }
      const im = frames[k];
      if (!im || !im.naturalWidth || k === current) return;
      current = k;
      const cw = canvas.width, ch = canvas.height;
      const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      const w = im.naturalWidth * s, h = im.naturalHeight * s;
      ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    const progress = () => {
      const r = section.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      return run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
    };

    const fade = (p, a, b) => {
      // 0 → 1 over the first 25% of the chapter, hold, 1 → 0 over the last 25%
      const len = b - a, e = len * 0.25;
      if (p <= a || p >= b) return 0;
      if (p < a + e) return (p - a) / e;
      if (p > b - e) return (b - p) / e;
      return 1;
    };

    let queued = false;
    const render = () => {
      queued = false;
      const p = progress();
      draw(Math.round(p * (set.count - 1)));
      chapterRefs.current.forEach((el, i) => {
        if (!el) return;
        const [a, b] = CHAPTERS[i];
        const o = i === 0 ? Math.max(0, 1 - p / b) : fade(p, a, b);
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - o) * 30).toFixed(1)}px, 0)`;
        el.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
      });
      section.style.setProperty('--film-p', p.toFixed(4));
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(render); } };

    // first frame right away, then the rest in order, a few at a time
    const load = (i) => new Promise((res) => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = im.onerror = () => { res(); if (alive) onScroll(); };
      im.src = `${set.dir}${pad(i + 1)}.webp`;
      frames[i] = im;
    });
    (async () => {
      await load(0);
      let next = 1;
      const worker = async () => { while (alive && next < set.count) { const i = next++; await load(i); } };
      await Promise.all([worker(), worker(), worker(), worker()]);
    })();

    size();
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onResize = () => { size(); render(); };
    window.addEventListener('resize', onResize);
    return () => {
      alive = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const ch = (i) => (el) => { chapterRefs.current[i] = el; };

  return (
    <section className="ct-film" ref={sectionRef} id="top" aria-label="The Coffee Town — a journey through the estate">
      <div className="ct-film__stage">
        <canvas className="ct-film__canvas" ref={canvasRef} aria-hidden="true" />
        <div className="ct-film__shade" aria-hidden="true" />

        <div className="ct-film__chapter ct-film__chapter--start" ref={ch(0)}>
          <h1 className="visually-hidden">The Coffee Town — coffee estate homestay, Chikmagalur</h1>
          <p className="nx-eyebrow">A 4th-generation coffee estate · Chikmagalur</p>
          <p className="ct-film__cue"><span>Scroll to begin the journey</span><i aria-hidden="true" /></p>
        </div>

        <div className="ct-film__chapter" ref={ch(1)}>
          <p className="nx-eyebrow">Into the estate</p>
          <h2 className="nx-display">Arabica at 3,400 ft, <em>wrapped in morning mist.</em></h2>
        </div>

        <div className="ct-film__chapter" ref={ch(2)}>
          <p className="nx-eyebrow">Your home on the estate</p>
          <h2 className="nx-display">A two-storey family house, <em>right in the plantation.</em></h2>
        </div>

        <div className="ct-film__chapter ct-film__chapter--end" ref={ch(3)}>
          <p className="nx-eyebrow">Mullayanagiri · Chikmagalur</p>
          <h2 className="nx-display">Brewed in the hills. <em>Best under moonlight.</em></h2>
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
