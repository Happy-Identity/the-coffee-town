'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: one continuous camera sequence, played by the scroll (no sound).
  The frames (public/assets/seq) come from the client's estate video (cleaned dissolves, day-to-night lined up):
  coffee cherries → sunrise over the estate → the misty plantation → the house by day → the house at night.
  Then the golden emblem settles in with the booking buttons. Scroll up and it all rewinds.
  The shown frame glides toward the scroll position, so fast scrolling never jumps.
*/
const SETS = {
  d: { dir: '/assets/seq/d/', count: 159 },
  m: { dir: '/assets/seq/m/', count: 159 },
};
const FILM_END = 0.86; // the sequence uses this share of the scroll; the emblem finale uses the rest
const CAPS = [[0.0, 0.17], [0.25, 0.37], [0.39, 0.48], [0.51, 0.64], [0.69, 0.86]];

export default function SeqFilm() {
  const secRef = useRef(null);
  const canvasRef = useRef(null);
  const capRefs = useRef([]);
  const emblemRef = useRef(null);
  const emblemImgRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current, canvas = canvasRef.current;
    if (!sec || !canvas) return;
    const ctx = canvas.getContext('2d');
    const set = window.matchMedia('(max-aspect-ratio: 4/5)').matches ? SETS.m : SETS.d;
    const n = set.count;
    const frames = new Array(n);
    let drawn = -1, cur = 0, target = 0, running = false, alive = true;
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const ease = (t) => t * t * (3 - 2 * t);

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
    const progress = () => {
      const r = sec.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      return run > 0 ? clamp(-r.top / run) : 0;
    };

    const overlays = (p) => {
      capRefs.current.forEach((el, i) => {
        if (!el) return;
        const [a, b] = CAPS[i];
        const e = (b - a) * 0.3;
        const o = i === 0 ? clamp(1 - p / b) : p <= a || p >= b ? 0 : p < a + e ? (p - a) / e : p > b - e ? (b - p) / e : 1;
        const eo = ease(o);
        el.style.opacity = eo.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - eo) * 28).toFixed(1)}px, 0)`;
      });
      const t = ease(clamp((p - (FILM_END + 0.01)) / 0.09));
      if (emblemRef.current) emblemRef.current.style.opacity = t.toFixed(3);
      if (emblemImgRef.current) emblemImgRef.current.style.transform = `scale(${(1.08 - 0.08 * t).toFixed(4)})`;
      if (endRef.current) {
        const b = ease(clamp((p - (FILM_END + 0.06)) / 0.07));
        endRef.current.style.opacity = b.toFixed(3);
        endRef.current.style.transform = `translate3d(0, ${((1 - b) * 24).toFixed(1)}px, 0)`;
        endRef.current.style.pointerEvents = b > 0.5 ? 'auto' : 'none';
      }
      const r = sec.getBoundingClientRect();
      document.documentElement.classList.toggle('ct-on-film', r.top <= 1 && r.bottom > window.innerHeight * 0.6);
    };

    const tick = () => {
      if (!alive) return;
      cur += (target - cur) * 0.12; // the film eases toward the scroll position, so it never snaps
      if (Math.abs(target - cur) < 0.02) cur = target;
      draw(Math.round(cur));
      if (cur !== target) requestAnimationFrame(tick); else running = false;
    };
    const update = () => {
      const p = progress();
      target = clamp(p / FILM_END) * (n - 1);
      overlays(p);
      if (!running) { running = true; requestAnimationFrame(tick); }
    };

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
    cur = target = clamp(progress() / FILM_END) * (n - 1);
    update();
    window.addEventListener('scroll', update, { passive: true });
    const onResize = () => { size(); update(); };
    window.addEventListener('resize', onResize);
    return () => {
      alive = false;
      document.documentElement.classList.remove('ct-on-film');
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const cap = (i) => (el) => { capRefs.current[i] = el; };

  return (
    <section className="ct-film ct-seq" ref={secRef} id="top" aria-label="The Coffee Town: a journey through the estate">
      <div className="ct-film__stage ct-seq__stage">
        <canvas className="ct-film__canvas" ref={canvasRef} aria-hidden="true" />
        <div className="ct-film__shade" aria-hidden="true" />

        <div className="ct-film__chapter ct-film__chapter--start" ref={cap(0)}>
          <p className="nx-eyebrow">A 4th-generation coffee estate · Chikmagalur</p>
          <h1 className="nx-display"><span className="visually-hidden">The Coffee Town — </span>Grown on the slopes of <em>Mullayanagiri.</em></h1>
          <p className="ct-film__cue"><span>Scroll to explore</span><i aria-hidden="true" /></p>
        </div>
        <div className="ct-film__chapter" ref={cap(1)}>
          <p className="nx-eyebrow">Into the estate</p>
          <h2 className="nx-display">Arabica at 3,400 ft, <em>wrapped in morning mist.</em></h2>
        </div>
        <div className="ct-film__chapter" ref={cap(2)}>
          <p className="nx-eyebrow">Walk the plantation</p>
          <h2 className="nx-display">Trails through the coffee, <em>mist on every slope.</em></h2>
        </div>
        <div className="ct-film__chapter" ref={cap(3)}>
          <p className="nx-eyebrow">Your home on the estate</p>
          <h2 className="nx-display">A two-storey family house, <em>right in the plantation.</em></h2>
        </div>
        <div className="ct-film__chapter" ref={cap(4)}>
          <p className="nx-eyebrow">Evening on the estate</p>
          <h2 className="nx-display">Golden evenings, <em>moonlit nights.</em></h2>
        </div>

        <div className="ct-pj__layer ct-sf__emblem ct-seq__emblem" ref={emblemRef} style={{ opacity: 0 }}>
          <img className="ct-sf__emblem-bg" src="/images/ct-scene-emblem.webp" alt="" aria-hidden="true" />
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet="/images/ct-scene-emblem-m.webp" />
            <img ref={emblemImgRef} className="ct-pj__img" src="/images/ct-scene-emblem.webp" alt="The Coffee Town golden emblem" loading="lazy" decoding="async" />
          </picture>
        </div>
        <div className="ct-pj__cap ct-sf__end ct-seq__end" ref={endRef} style={{ opacity: 0 }}>
          <div className="ct-pj__actions">
            <a className="nx-btn" href="/pages/contact?via=whatsapp">Book your stay</a>
            <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the rooms</a>
          </div>
        </div>
      </div>
    </section>
  );
}
