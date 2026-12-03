'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: photo journey, driven by the scroll.
  The screen holds still. As you scroll down, each photo slowly zooms in (a camera pushing forward),
  then dissolves into the next one. Scroll up and it all zooms back out and rewinds.
  Built from sharp still photos, so it never looks low quality the way the video reel did.
  To change a photo, swap its `src` below (landscape, ideally 2000px+ wide).
*/
const SCENES = [
  {
    src: '/images/estate-coffee-cherries.jpg',
    alt: 'Ripe coffee cherries on the estate',
    from: 0, to: 0.38, origin: '58% 46%',
    eyebrow: 'A 4th-generation coffee estate · Chikmagalur',
    title: <>Grown on the slopes of <em>Mullayanagiri.</em></>,
    first: true,
  },
  {
    src: '/images/estate-stay-house.jpg',
    alt: 'The two-storey estate house in the morning mist',
    from: 0.32, to: 0.7, origin: '48% 52%',
    eyebrow: 'Your home on the estate',
    title: <>A two-storey family house, <em>right in the plantation.</em></>,
  },
  {
    src: '/images/day-evening-house.jpg',
    alt: 'The estate house in warm evening light',
    from: 0.64, to: 1, origin: '62% 48%',
    eyebrow: 'Mullayanagiri · Chikmagalur',
    title: <>Wake to the mist. <em>End by the bonfire.</em></>,
    last: true,
  },
];
const FADE = 0.07; // share of the scroll used for each dissolve

export default function PhotoJourney() {
  const secRef = useRef(null);
  const imgRefs = useRef([]);
  const layerRefs = useRef([]);
  const capRefs = useRef([]);
  const cueRef = useRef(null);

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
        const layer = layerRefs.current[i], img = imgRefs.current[i], cap = capRefs.current[i];
        if (!layer || !img) return;
        const local = clamp((p - s.from) / (s.to - s.from));
        const fadeIn = s.first ? 1 : ease(clamp((p - s.from) / FADE));
        const fadeOut = s.last ? 0 : ease(clamp((p - SCENES[i + 1].from) / FADE));
        // the next photo fades in on top of this one, so the picture never dips dark mid-dissolve
        const covered = !s.last && p >= SCENES[i + 1].from + FADE;
        layer.style.opacity = covered ? '0' : fadeIn.toFixed(3);
        // slow push-in while the scene is on screen, plus a quicker push as it dissolves away
        const scale = 1.02 + 0.16 * local + 0.12 * fadeOut;
        img.style.transform = `scale(${scale.toFixed(4)})`;

        if (cap) {
          // captions arrive a little after the photo and leave a little before it
          const inT = s.first ? 1 : ease(clamp((p - s.from - FADE * 0.6) / 0.08));
          const outT = s.last ? 0 : ease(clamp((p - (s.to - FADE - 0.1)) / 0.08));
          const o = inT * (1 - outT);
          cap.style.opacity = o.toFixed(3);
          cap.style.transform = `translate3d(0, ${((1 - inT) * 34 - outT * 24).toFixed(1)}px, 0)`;
          cap.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
        }
      });
      if (cueRef.current) cueRef.current.style.opacity = (1 - ease(clamp(p / 0.08))).toFixed(3);
      sec.style.setProperty('--pj-p', p.toFixed(4));
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(render); } };
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  return (
    <section className="ct-pj" ref={secRef} id="top" aria-label="The Coffee Town: a walk through the estate">
      <div className="ct-pj__stage">
        {SCENES.map((s, i) => (
          <div key={i} className="ct-pj__layer" ref={(el) => { layerRefs.current[i] = el; }} style={{ opacity: i === 0 ? 1 : 0, zIndex: i + 1 }}>
            <img
              ref={(el) => { imgRefs.current[i] = el; }}
              className="ct-pj__img"
              src={s.src}
              alt={s.alt}
              style={{ transformOrigin: s.origin }}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              decoding="async"
            />
          </div>
        ))}
        <div className="ct-pj__shade" aria-hidden="true" />

        {SCENES.map((s, i) => (
          <div key={`c${i}`} className="ct-pj__cap" ref={(el) => { capRefs.current[i] = el; }} style={{ opacity: i === 0 ? 1 : 0 }}>
            <p className="nx-eyebrow">{s.eyebrow}</p>
            {s.first
              ? <h1 className="nx-display"><span className="visually-hidden">The Coffee Town — </span>{s.title}</h1>
              : <h2 className="nx-display">{s.title}</h2>}
            {s.last && (
              <div className="ct-pj__actions">
                <a className="nx-btn" href="/pages/contact?via=whatsapp">Book your stay</a>
                <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the rooms</a>
              </div>
            )}
          </div>
        ))}

        <p className="ct-pj__cue" ref={cueRef} aria-hidden="true"><span>Scroll to explore</span><i /></p>
        <div className="ct-pj__bar" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
