'use client';
import { useEffect, useRef } from 'react';

/*
  Footer sign-off (client request): "Moonlit Homestay" in bold white, and below it the golden line
  "In the world of CHAOS, enjoy nature, enjoy peace."
  Animation when it scrolls into view: a gold crescent moon rises with a few twinkling stars, gold lines draw
  out from the centre, the name appears letter by letter and a slow gold shimmer passes over it, the line fades
  in word by word while the letters of CHAOS start scattered and settle calmly into place (chaos → peace).
  It resets when scrolled away, so it plays again next time.
*/
const NAME = 'Moonlit Homestay';
const LINE_BEFORE = ['In', 'the', 'world', 'of'];
const LINE_AFTER = ['enjoy', 'nature,', 'enjoy', 'peace.'];
// where each CHAOS letter starts before it settles (x px, y px, rotate deg)
const SCATTER = [[-22, -18, -24], [14, 20, 18], [-8, -26, 12], [20, -14, -20], [-16, 18, 26]];

export default function FooterSignoff() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add('is-in');
      else if (e.boundingClientRect.top > 0) el.classList.remove('is-in');
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let wi = 0;
  return (
    <div className="ct-signoff" ref={ref}>
      <div className="ct-signoff__glow" aria-hidden="true" />
      <div className="ct-signoff__stars" aria-hidden="true">
        {[[12, 30], [22, 62], [31, 18], [69, 24], [78, 58], [88, 34], [8, 70], [93, 72], [42, 12], [58, 10]].map(([x, y], i) => (
          <i key={i} style={{ left: `${x}%`, top: `${y}%`, '--d': `${(i % 5) * 0.6}s`, '--s': `${2 + (i % 3)}px` }} />
        ))}
      </div>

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

        <div className="ct-signoff__row">
          <span className="ct-signoff__rule ct-signoff__rule--l" aria-hidden="true" />
          <p className="ct-signoff__name" aria-label={NAME}>
            {NAME.split('').map((c, i) => (
              <span key={i} aria-hidden="true" style={{ '--i': i }}>{c === ' ' ? ' ' : c}</span>
            ))}
          </p>
          <span className="ct-signoff__rule ct-signoff__rule--r" aria-hidden="true" />
        </div>

        <p className="ct-signoff__line" aria-label="In the world of CHAOS, enjoy nature, enjoy peace.">
          <span aria-hidden="true">
            <span className="ct-w" style={{ '--w': wi++ }}>“</span>
            {LINE_BEFORE.map((w) => <span key={w} className="ct-w" style={{ '--w': wi++ }}>{w}&nbsp;</span>)}
            <span className="ct-chaos" style={{ '--w': wi++ }}>
              {'CHAOS'.split('').map((c, i) => (
                <span key={i} style={{ '--x': `${SCATTER[i][0]}px`, '--y': `${SCATTER[i][1]}px`, '--r': `${SCATTER[i][2]}deg`, '--k': i }}>{c}</span>
              ))}
            </span>
            <span className="ct-w" style={{ '--w': wi++ }}>,&nbsp;</span>
            {LINE_AFTER.map((w, i) => <span key={i} className="ct-w" style={{ '--w': wi++ }}>{w}{i < LINE_AFTER.length - 1 ? ' ' : ''}</span>)}
            <span className="ct-w" style={{ '--w': wi++ }}>”</span>
          </span>
        </p>
      </div>
    </div>
  );
}
