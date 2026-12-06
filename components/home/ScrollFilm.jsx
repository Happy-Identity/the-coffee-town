'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: scroll-controlled film, Apple style.
  Every frame of the estate film (coffee cherries → misty hills at sunrise → the house by day → the house
  under the moon) is drawn on a canvas, then the screen settles into darkness and the real logo rises in.
  A "Sound" button plays the film's ambience while you are in this section (browsers only allow sound after a click). The scroll position sets the frame: scroll down plays forward, scroll up rewinds,
  stop and it holds. The frame glides toward the scroll position (smoothing), so a fast flick never jumps.
*/
const SETS = {
  d: { dir: '/assets/film/d/', count: 130 },
  m: { dir: '/assets/film/m/', count: 130 },
};

// caption timing, as a share of the scroll through the section
const CHAPTERS = [
  [0.0, 0.18],
  [0.24, 0.42],
  [0.47, 0.72],
  [0.8, 1.01],
];
const FILM_END = 0.8;      // the film plays over the first 80% of the scroll; the logo finale uses the rest
const SOUND_SRC = '/assets/coffee-town-ambience.m4a';

export default function ScrollFilm() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const chapterRefs = useRef([]);
  const darkRef = useRef(null);
  const logoRef = useRef(null);
  const soundRef = useRef(null);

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
        const o = i === 0 ? clamp(1 - p / b) : i === CHAPTERS.length - 1 ? clamp((p - a) / ((b - a) * 0.28)) : fade(p, a, b);
        const e = o * o * (3 - 2 * o);
        el.style.opacity = e.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - e) * 26).toFixed(1)}px, 0)`;
        el.style.pointerEvents = e > 0.5 ? 'auto' : 'none';
      });
      section.style.setProperty('--film-p', p.toFixed(4));
    };

    const finale = (p) => {
      const d = clamp((p - (FILM_END - 0.06)) / 0.08);
      if (darkRef.current) darkRef.current.style.opacity = (d * d * (3 - 2 * d)).toFixed(3);
      if (logoRef.current) {
        const t = clamp((p - FILM_END) / 0.12), e = t * t * (3 - 2 * t);
        logoRef.current.style.opacity = e.toFixed(3);
        logoRef.current.style.transform = `scale(${(0.86 + 0.14 * e).toFixed(4)})`;
        logoRef.current.style.filter = `blur(${((1 - e) * 10).toFixed(2)}px)`;
      }
    };

    // ambience: only after the visitor turns sound on; plays while this section is on screen
    let audio = null, soundOn = false, inView = false, fadeTimer = 0;
    const fadeTo = (v) => {
      if (!audio) return;
      clearInterval(fadeTimer);
      if (v > 0 && audio.paused) audio.play().catch(() => {});
      fadeTimer = setInterval(() => {
        const nv = audio.volume + (v - audio.volume) * 0.18;
        audio.volume = Math.abs(v - nv) < 0.01 ? v : nv;
        if (audio.volume === v) { clearInterval(fadeTimer); if (v === 0) audio.pause(); }
      }, 50);
    };
    const btn = soundRef.current;
    const setBtn = () => { if (btn) { btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); btn.querySelector('.ct-film__sound-label').textContent = soundOn ? 'Sound on' : 'Sound off'; } };
    const onSound = () => {
      soundOn = !soundOn;
      if (soundOn && !audio) { audio = new Audio(SOUND_SRC); audio.loop = true; audio.volume = 0; }
      fadeTo(soundOn && inView ? 0.6 : 0);
      setBtn();
    };
    if (btn) btn.addEventListener('click', onSound);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (soundOn) fadeTo(inView ? 0.6 : 0); }, { threshold: 0.15 });
    io.observe(section);
    const onHide = () => { if (soundOn) fadeTo(document.hidden ? 0 : (inView ? 0.6 : 0)); };
    document.addEventListener('visibilitychange', onHide);

    const tick = () => {
      if (!alive) return;
      cur += (target - cur) * 0.16;
      if (Math.abs(target - cur) < 0.04) cur = target;
      draw(Math.round(cur));
      if (cur !== target) requestAnimationFrame(tick); else running = false;
    };
    const update = () => {
      const p = progress();
      target = clamp(p / FILM_END) * (n - 1);
      finale(p);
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
    cur = target = clamp(progress() / FILM_END) * (n - 1);
    update();
    window.addEventListener('scroll', update, { passive: true });
    const onResize = () => { size(); update(); };
    window.addEventListener('resize', onResize);
    return () => {
      alive = false;
      io.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      if (btn) btn.removeEventListener('click', onSound);
      clearInterval(fadeTimer);
      if (audio) audio.pause();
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
            <span className="visually-hidden">The Coffee Town — </span>Grown on the slopes of <em>Mullayanagiri.</em>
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

        <div className="ct-film__dark" ref={darkRef} aria-hidden="true" />

        <div className="ct-film__chapter ct-film__chapter--end" ref={ch(3)}>
          <div className="ct-film__logo" ref={logoRef}>
            <img src="/images/the-coffee-town-logo.png" alt="The Coffee Town" width="475" height="600" />
          </div>
          <div className="ct-film__actions">
            <a className="nx-btn" href="/pages/contact?via=whatsapp">Book your stay</a>
            <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the rooms</a>
          </div>
        </div>

        <button type="button" className="ct-film__sound" ref={soundRef} aria-pressed="false" aria-label="Turn the estate ambience sound on or off">
          <span className="ct-film__bars" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="ct-film__sound-label">Sound off</span>
        </button>

        <div className="ct-film__bar" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
