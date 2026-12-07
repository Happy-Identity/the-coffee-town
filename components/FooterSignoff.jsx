'use client';
import { useEffect, useRef } from 'react';

/*
  Footer sign-off (client request): "Moonlit Homestay" in bold white, and below it the golden line
  Client update (7 Dec): "Moonlit Homestay" + the CHAOS line moved to the top of the home page (ScrubVideo);
  the bottom now carries "A peaceful stay, delicious homemade food and beautiful memories in the heart of Chikmagalur."
  Calm reveal when it scrolls into view: a soft glow and small gold moon fade in, the name is revealed
  left to right with a soft edge while its spacing gently tightens, a gold hairline draws out from the
  centre, then the golden line fades up. Plays once each time it comes into view.
*/
export default function FooterSignoff() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add('is-in');
      else if (e.boundingClientRect.top > 0) el.classList.remove('is-in');
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
        <p className="ct-signoff__name ct-signoff__name--line">
          A peaceful stay, delicious homemade food and beautiful memories in the heart of <em>Chikmagalur.</em>
        </p>
        <span className="ct-signoff__rule" aria-hidden="true" />
      </div>
    </div>
  );
}
