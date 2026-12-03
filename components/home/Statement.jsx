'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO: "words light up as you scroll".
  One large sentence sits on a dark screen in dim text. As you scroll down, the words light up one by one
  (key words in gold); scroll up and they dim again in reverse. The section holds still while this happens.
*/
const TEXT = [
  { w: 'For' }, { w: 'four', g: 1 }, { w: 'generations,', g: 1 }, { w: 'our' }, { w: 'family' }, { w: 'has' },
  { w: 'grown' }, { w: 'coffee' }, { w: 'on' }, { w: 'the' }, { w: 'slopes' }, { w: 'of' }, { w: 'Mullayanagiri.', g: 1 },
  { w: 'Stay' }, { w: 'in' }, { w: 'the' }, { w: 'house' }, { w: 'among' }, { w: 'the' }, { w: 'plants,' },
  { w: 'wake' }, { w: 'to' }, { w: 'the' }, { w: 'mist,', g: 1 }, { w: 'and' }, { w: 'drink' }, { w: 'your' },
  { w: 'coffee' }, { w: 'where', g: 1 }, { w: 'it', g: 1 }, { w: 'grows.', g: 1 },
];

export default function Statement() {
  const secRef = useRef(null);
  const wordRefs = useRef([]);
  const footRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const words = wordRefs.current.filter(Boolean);
    const n = words.length;
    const clamp = (v) => Math.min(1, Math.max(0, v));
    let queued = false;
    const render = () => {
      queued = false;
      const r = sec.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? clamp(-r.top / run) : 0;
      // words light across the first 82% of the scroll; each word fades over ~2.5 words' worth of scroll
      const lit = (p / 0.82) * (n + 2.5);
      words.forEach((el, i) => {
        const t = clamp((lit - i) / 2.5);
        el.style.setProperty('--lit', t.toFixed(3));
      });
      if (footRef.current) {
        const f = clamp((p - 0.84) / 0.1);
        footRef.current.style.opacity = f.toFixed(3);
        footRef.current.style.transform = `translate3d(0, ${((1 - f) * 20).toFixed(1)}px, 0)`;
        footRef.current.style.pointerEvents = f > 0.5 ? 'auto' : 'none';
      }
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(render); } };
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  return (
    <section className="ct-say" ref={secRef} aria-label="Our story">
      <div className="ct-say__stage">
        <p className="nx-eyebrow ct-say__eyebrow">Our story</p>
        <p className="ct-say__text">
          {TEXT.map((t, i) => (
            <span key={i} ref={(el) => { wordRefs.current[i] = el; }} className={t.g ? 'ct-say__w ct-say__w--g' : 'ct-say__w'}>
              {t.w}{' '}
            </span>
          ))}
        </p>
        <div className="ct-say__foot" ref={footRef}>
          <a className="nx-arrowlink" href="/pages/our-story"><span>Read our full story</span></a>
        </div>
      </div>
    </section>
  );
}
