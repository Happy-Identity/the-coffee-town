'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: the estate film, built from five sharp stills instead of video frames.
  The screen holds still while you scroll. Each image moves like a slow camera (zoom), then dissolves
  into the next: coffee cherries → misty estate → the house at golden hour → the same house under the moon
  (day turns to night) → the golden emblem with the booking buttons. Scroll up and everything rewinds.
  Only transforms and opacity change, so it stays smooth and razor sharp on every screen.
  A "Sound" button plays the estate ambience while this section is on screen (browsers need a click first).
*/
const SCENES = [
  { img: 'ct-scene-cherries', alt: 'Ripe coffee cherries with morning dew', from: 0.0, to: 0.22, zoom: [1.0, 1.14], origin: '45% 48%' },
  { img: 'ct-scene-estate', alt: 'Misty coffee estate hills at sunrise', from: 0.18, to: 0.42, zoom: [1.12, 1.0], origin: '50% 55%' },
  { img: 'ct-scene-house-day', alt: 'The two-storey estate house at golden hour', from: 0.38, to: 0.62, zoom: [1.0, 1.08], origin: '52% 58%' },
  { img: 'ct-scene-house-night', alt: 'The same house under a full moon', from: 0.58, to: 0.8, zoom: [1.08, 1.13], origin: '52% 58%', soft: true },
  { img: 'ct-scene-emblem', alt: 'The Coffee Town golden emblem', from: 0.76, to: 1.0, zoom: [1.06, 0.94], origin: '50% 45%', last: true },
];
const FADE = 0.06;
const DIP = 0.05; // the night house dims to dark over this much scroll before the emblem appears
// captions: [start, end] in scroll progress
const CAPS = [[0.0, 0.17], [0.22, 0.38], [0.43, 0.74], [0.84, 1.01]];
const SOUND_SRC = '/assets/coffee-town-ambience.m4a';

export default function StillFilm() {
  const secRef = useRef(null);
  const layerRefs = useRef([]);
  const imgRefs = useRef([]);
  const capRefs = useRef([]);
  const soundRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const ease = (t) => t * t * (3 - 2 * t);
    let queued = false;

    const render = () => {
      queued = false;
      const r = sec.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? clamp(-r.top / run) : 0;

      SCENES.forEach((s, i) => {
        const layer = layerRefs.current[i], img = imgRefs.current[i];
        if (!layer || !img) return;
        const next = SCENES[i + 1];
        // the emblem arrives a beat later, after the house has dimmed into darkness (no ghosting)
        const start = s.last ? s.from + DIP : s.from;
        const fadeIn = i === 0 ? 1 : ease(clamp((p - start) / FADE));
        const covered = next && p >= next.from + (next.last ? DIP : 0) + FADE;
        layer.style.opacity = covered ? '0' : fadeIn.toFixed(3);
        if (next && next.last) {
          const dim = ease(clamp((p - next.from) / DIP));
          img.style.filter = dim > 0 ? `brightness(${(1 - 0.92 * dim).toFixed(3)})` : '';
        }
        const local = clamp((p - s.from) / (s.to - s.from));
        const out = next && !next.soft ? ease(clamp((p - next.from) / FADE)) : 0;
        const z = s.zoom[0] + (s.zoom[1] - s.zoom[0]) * local + 0.06 * out;
        img.style.transform = `scale(${z.toFixed(4)})`;
      });

      capRefs.current.forEach((el, i) => {
        if (!el) return;
        const [a, b] = CAPS[i];
        const last = i === CAPS.length - 1;
        const len = b - a, e = len * 0.3;
        let o;
        if (i === 0) o = clamp(1 - p / b);
        else if (last) o = clamp((p - a) / e);
        else o = p <= a || p >= b ? 0 : p < a + e ? (p - a) / e : p > b - e ? (b - p) / e : 1;
        const eo = ease(o);
        el.style.opacity = eo.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - eo) * 28).toFixed(1)}px, 0)`;
        el.style.pointerEvents = eo > 0.5 ? 'auto' : 'none';
      });
      sec.style.setProperty('--pj-p', p.toFixed(4));
      // while the film fills the screen, the menu floats over it instead of a solid bar
      document.documentElement.classList.toggle('ct-on-film', r.top <= 1 && r.bottom > window.innerHeight * 0.6);
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(render); } };
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // ambience sound, only after the visitor turns it on; plays while the section is on screen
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
    const onSound = () => {
      soundOn = !soundOn;
      if (soundOn && !audio) { audio = new Audio(SOUND_SRC); audio.loop = true; audio.volume = 0; }
      fadeTo(soundOn && inView ? 0.6 : 0);
      if (btn) { btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); btn.querySelector('.ct-film__sound-label').textContent = soundOn ? 'Sound on' : 'Sound off'; }
    };
    if (btn) btn.addEventListener('click', onSound);
    const io = new IntersectionObserver(([en]) => { inView = en.isIntersecting; if (soundOn) fadeTo(inView ? 0.6 : 0); }, { threshold: 0.15 });
    io.observe(sec);
    const onHide = () => { if (soundOn) fadeTo(document.hidden ? 0 : (inView ? 0.6 : 0)); };
    document.addEventListener('visibilitychange', onHide);

    return () => {
      document.documentElement.classList.remove('ct-on-film');
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      io.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      if (btn) btn.removeEventListener('click', onSound);
      clearInterval(fadeTimer);
      if (audio) audio.pause();
    };
  }, []);

  const cap = (i) => (el) => { capRefs.current[i] = el; };

  return (
    <section className="ct-pj ct-sf" ref={secRef} id="top" aria-label="The Coffee Town: a journey through the estate">
      <div className="ct-pj__stage">
        {SCENES.map((s, i) => (
          <div key={s.img} className={s.last ? 'ct-pj__layer ct-sf__emblem' : 'ct-pj__layer'} ref={(el) => { layerRefs.current[i] = el; }} style={{ opacity: i === 0 ? 1 : 0, zIndex: i + 1 }}>
            {s.last && <img className="ct-sf__emblem-bg" src={`/images/${s.img}.webp`} alt="" aria-hidden="true" />}
            <picture>
              <source media="(max-aspect-ratio: 4/5)" srcSet={`/images/${s.img}-m.webp`} />
              <img
                ref={(el) => { imgRefs.current[i] = el; }}
                className="ct-pj__img"
                src={`/images/${s.img}.webp`}
                alt={s.alt}
                style={{ transformOrigin: s.origin }}
                loading="eager"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
              />
            </picture>
          </div>
        ))}
        <div className="ct-pj__shade ct-sf__shade" aria-hidden="true" />

        <div className="ct-pj__cap" ref={cap(0)} style={{ opacity: 1 }}>
          <p className="nx-eyebrow">A 4th-generation coffee estate · Chikmagalur</p>
          <h1 className="nx-display"><span className="visually-hidden">The Coffee Town — </span>Grown on the slopes of <em>Mullayanagiri.</em></h1>
          <p className="ct-film__cue"><span>Scroll to explore</span><i aria-hidden="true" /></p>
        </div>
        <div className="ct-pj__cap" ref={cap(1)} style={{ opacity: 0 }}>
          <p className="nx-eyebrow">Into the estate</p>
          <h2 className="nx-display">Arabica at 3,400 ft, <em>wrapped in morning mist.</em></h2>
        </div>
        <div className="ct-pj__cap" ref={cap(2)} style={{ opacity: 0 }}>
          <p className="nx-eyebrow">Your home on the estate</p>
          <h2 className="nx-display">A two-storey family house, <em>golden by day, moonlit by night.</em></h2>
        </div>
        <div className="ct-pj__cap ct-sf__end" ref={cap(3)} style={{ opacity: 0 }}>
          <div className="ct-pj__actions">
            <a className="nx-btn" href="/pages/contact?via=whatsapp">Book your stay</a>
            <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the rooms</a>
          </div>
        </div>

        <button type="button" className="ct-film__sound" ref={soundRef} aria-pressed="false" aria-label="Turn the estate ambience sound on or off">
          <span className="ct-film__bars" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="ct-film__sound-label">Sound off</span>
        </button>
        <div className="ct-pj__bar" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
