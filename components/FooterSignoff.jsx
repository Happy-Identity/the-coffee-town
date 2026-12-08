'use client';
import { useEffect, useRef, useState } from 'react';

/*
  Footer sign-off. Client update (7 Dec): "Moonlit Homestay" + the CHAOS line live at the top of the home page;
  the bottom carries "A peaceful stay, delicious homemade food and beautiful memories in the heart of Chikmagalur."
  Animation (client request 8 Dec, "typing"): when it scrolls into view the gold moon fades in, then the sentence
  types itself out letter by letter with a blinking gold cursor ("Chikmagalur." in gold italics), and when it has
  finished a gold hairline draws out from the centre. The full sentence is laid out invisibly from the start, so
  nothing on the page moves while it types. It resets when scrolled away, so it types again next time.
*/
const PLAIN = 'A peaceful stay, delicious homemade food and beautiful memories in the heart of ';
const GOLD = 'Chikmagalur.';
const FULL = PLAIN + GOLD;
const START_MS = 350;  // after the moon appears
const CHAR_MS = 24;    // typing speed (ms per letter)

export default function FooterSignoff() {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setInView(true);
      else if (e.boundingClientRect.top > 0) setInView(false);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!inView) { setN(0); el && el.classList.remove('is-in', 'is-typed'); return; }
    el && el.classList.add('is-in');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setN(FULL.length); el && el.classList.add('is-typed'); return; }
    // smooth typing: driven by the screen's own refresh (requestAnimationFrame), so letters appear at an even pace
    let raf = 0, t0 = 0, last = -1;
    const tick = (now) => {
      if (!t0) t0 = now + START_MS;
      const i = Math.max(0, Math.min(FULL.length, Math.floor((now - t0) / CHAR_MS)));
      if (i !== last) { last = i; setN(i); }
      if (i >= FULL.length) { el && el.classList.add('is-typed'); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const plainShown = PLAIN.slice(0, Math.min(n, PLAIN.length));
  const plainRest = PLAIN.slice(plainShown.length);
  const goldShown = GOLD.slice(0, Math.max(0, n - PLAIN.length));
  const goldRest = GOLD.slice(goldShown.length);
  const caretInGold = n > PLAIN.length;
  const caret = <span className="ct-type-caret" aria-hidden="true" />;

  return (
    <div className="ct-signoff" ref={ref}>
      <div className="ct-signoff__glow" aria-hidden="true" />
      <div className="nx-wrap ct-signoff__inner">
        <svg className="ct-signoff__moon" viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="ctMoonGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f8dc95" />
              <stop offset=".55" stopColor="#e0a43a" />
              <stop offset="1" stopColor="#b97d1f" />
            </linearGradient>
          </defs>
          <path d="M40 6a26 26 0 1 0 18 44A22 22 0 0 1 40 6Z" fill="url(#ctMoonGold)" />
        </svg>
        <p className="ct-signoff__type" aria-label={FULL}>
          <span aria-hidden="true">
            {plainShown}
            {!caretInGold && caret}
            <span className="ct-type-ghost">{plainRest}</span>
            <em>
              {goldShown}
              {caretInGold && caret}
              <span className="ct-type-ghost">{goldRest}</span>
            </em>
          </span>
        </p>
        <span className="ct-signoff__rule" aria-hidden="true" />
      </div>
    </div>
  );
}
