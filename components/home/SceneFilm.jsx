'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: scroll-triggered scenes built only from the sharp estate images (no video, no sound).
  The section holds still while you scroll. Each scroll step plays a smooth, timed transition (like a short
  clip) into the next scene; scrolling up plays it back. While a scene is on screen it drifts slowly, so it
  always feels alive. The day and night house images are lined up, so day melts into night in place.
  After the night scene the golden emblem settles in with the booking buttons.
*/
const SCENES = [
  { key: 'cherries', imgs: ['ct-scene-cherries'], alt: 'Ripe coffee cherries with morning dew',
    eyebrow: 'A 4th-generation coffee estate · Chikmagalur', title: <>Grown on the slopes of <em>Mullayanagiri.</em></>, first: true },
  { key: 'estate', imgs: ['ct-scene-estate'], alt: 'Misty coffee estate hills at sunrise',
    eyebrow: 'Into the estate', title: <>Arabica at 3,400 ft, <em>wrapped in morning mist.</em></> },
  { key: 'day', imgs: ['ct-scene-house-day'], alt: 'The two-storey estate house at golden hour', house: true,
    eyebrow: 'Your home on the estate', title: <>A two-storey family house, <em>right in the plantation.</em></> },
  { key: 'night', imgs: ['ct-scene-house-night'], alt: 'The same house under a full moon', house: true,
    eyebrow: 'Evening on the estate', title: <>Golden evenings, <em>moonlit nights.</em></> },
];
const STEPS = [0.14, 0.36, 0.58, 0.8]; // scroll progress where the next scene starts (the last one = emblem)

export default function SceneFilm() {
  const secRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    let scene = -1;
    const setScene = (i) => {
      if (i === scene) return;
      const prev = scene;
      scene = i;
      sec.dataset.scene = String(i);
      sec.dataset.dir = prev < 0 || i > prev ? 'fwd' : 'back';
      sec.querySelectorAll('[data-i]').forEach((el) => {
        const k = +el.dataset.i;
        el.classList.toggle('is-on', k === i);
        el.classList.toggle('is-past', k < i);
      });
      sec.querySelector('.ct-scn__finale').classList.toggle('is-on', i >= SCENES.length);
    };
    const update = () => {
      const r = sec.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
      let i = 0;
      while (i < STEPS.length && p >= STEPS[i]) i++;
      setScene(i);
      document.documentElement.classList.toggle('ct-on-film', r.top <= 1 && r.bottom > window.innerHeight * 0.6);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      document.documentElement.classList.remove('ct-on-film');
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="ct-scn" ref={secRef} id="top" data-scene="0" aria-label="The Coffee Town: a journey through the estate">
      <div className="ct-scn__stage">
        {SCENES.map((s, i) => (
          <div key={s.key} className={`ct-scn__layer ct-scn__layer--${s.key}${i === 0 ? ' is-on' : ''}`} data-i={i}>
            <div className={`ct-scn__drift${s.house ? ' ct-scn__drift--house' : ''}`}>
              <picture>
                <source media="(max-aspect-ratio: 4/5)" srcSet={`/images/${s.imgs[0]}-m.webp`} />
                <img src={`/images/${s.imgs[0]}.webp`} alt={s.alt} loading="eager" fetchPriority={i === 0 ? 'high' : 'auto'} decoding="async" />
              </picture>
            </div>
          </div>
        ))}
        <div className="ct-scn__shade" aria-hidden="true" />

        {SCENES.map((s, i) => (
          <div key={`c-${s.key}`} className={`ct-scn__cap${i === 0 ? ' is-on' : ''}`} data-i={i}>
            <p className="nx-eyebrow">{s.eyebrow}</p>
            {s.first
              ? <h1 className="nx-display"><span className="visually-hidden">The Coffee Town — </span>{s.title}</h1>
              : <h2 className="nx-display">{s.title}</h2>}
            {s.first && <p className="ct-film__cue"><span>Scroll to explore</span><i aria-hidden="true" /></p>}
          </div>
        ))}

        <div className="ct-scn__finale">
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
