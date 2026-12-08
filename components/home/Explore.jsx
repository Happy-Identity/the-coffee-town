'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import siteConfig from '@/site.config';
import { HOME, CATEGORIES, PLACES, TOWNS, DAYS, MORE_DAYS, directions, project, VIEW, PX_PER_KM } from '@/lib/places';

/*
  "Explore Chikmagalur" (client request 8 Dec): places to visit around Moonlit Homestay, placed right after the logo
  at the end of the opening film.
  - A dark-and-gold map drawn from the real coordinates: the homestay in the middle, distance rings, the Baba Budan
    hills, and a gold pin for every place. When the section comes into view the rings open out and the pins drop in.
  - Filter chips (All / Peaks / Waterfalls / Lakes & wildlife / Temples).
  - Laptop: the map stays in view on the left while the place cards scroll on the right; pointing at a card lights its
    pin and draws the road line from the homestay. Clicking a pin brings its card into view.
  - Phone: the map on top, then cards you swipe sideways; the card in the middle lights its pin. Tapping a pin
    swipes to its card.
  - Every card has a "Directions" button (Google Maps from the homestay) and a "Plan this trip" WhatsApp button.
  - Below: a realistic 2-day plan, best time to visit and how to reach.
*/

const ICONS = {
  peak: <path d="M3 19 9.5 8l3.2 5.2L15 10l6 9H3Z" />,
  falls: <path d="M7 4h10M8 4v6c0 3-2 4-2 7M12 4v13M16 4v6c0 3 2 4 2 7M5 20c2-1.2 4-1.2 7 0s5 1.2 7 0" />,
  lake: <path d="M3 10c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 15c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />,
  temple: <path d="M12 3v2M9 8h6l-1-3h-4L9 8Zm-2 4h10l-1.5-4h-7L7 12Zm-2 8h14M6 20v-8h12v8M10 20v-4h4v4" />,
  all: <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
};
const Icon = ({ cat }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{ICONS[cat]}</svg>
);
const kmLabel = (p) => (p.km ? `${p.approx ? '≈ ' : ''}${p.km} km` : p.near);
const byId = Object.fromEntries(PLACES.map((p) => [p.id, p]));

// a gentle curve from the homestay to a place (looks like a road on the map)
const curve = (a, b) => {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
  const k = Math.min(60, len * 0.18);
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx - (dy / len) * k).toFixed(1)} ${(my + (dx / len) * k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};

export default function Explore() {
  const secRef = useRef(null);
  const listRef = useRef(null);
  const cardRefs = useRef({});
  const [cat, setCat] = useState('all');
  const [active, setActive] = useState(PLACES[0].id);
  const [inView, setInView] = useState(false);
  const [isPhone, setIsPhone] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const svgRef = useRef(null);
  const vbRef = useRef([0, 0, VIEW.w, VIEW.h]);

  const home = useMemo(() => project(HOME.lat, HOME.lng), []);
  const pts = useMemo(() => Object.fromEntries(PLACES.map((p) => [p.id, project(p.lat, p.lng)])), []);
  const shown = PLACES.filter((p) => cat === 'all' || p.cat === cat);
  const wa = (p) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hello, we'd like to visit ${p.name} during our stay at Moonlit Homestay. Could you help us plan it?`)}`;

  // play the map intro when the section comes into view
  useEffect(() => {
    // start when the map itself is on screen (the section is very tall, so a share of the section is not reliable)
    const el = secRef.current && secRef.current.querySelector('.ct-ex__map');
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // phones: the card in the middle of the swipe row is the active one
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mq = window.matchMedia('(max-width: 899px)');
    let io;
    const setup = () => {
      if (io) io.disconnect();
      if (!mq.matches) return;
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { setActive(e.target.dataset.id); setShowAll(false); } });
      }, { root: list, threshold: 0.6 });
      list.querySelectorAll('.ct-ex__card').forEach((c) => io.observe(c));
    };
    setup();
    mq.addEventListener ? mq.addEventListener('change', setup) : mq.addListener(setup);
    return () => { if (io) io.disconnect(); mq.removeEventListener ? mq.removeEventListener('change', setup) : mq.removeListener(setup); };
  }, [cat]);

  // keep the active place inside the current filter
  useEffect(() => {
    if (!shown.find((p) => p.id === active) && shown[0]) setActive(shown[0].id);
  }, [cat]); // eslint-disable-line react-hooks/exhaustive-deps

  // phones: the map zooms to show the homestay and the place you are looking at (tween the SVG viewBox)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const on = () => setIsPhone(mq.matches);
    on();
    mq.addEventListener ? mq.addEventListener('change', on) : mq.addListener(on);
    return () => { mq.removeEventListener ? mq.removeEventListener('change', on) : mq.removeListener(on); };
  }, []);
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const R = 0.82; // map height / width on phones
    let target;
    if (!isPhone) target = [0, 0, VIEW.w, VIEW.h];
    else {
      const q = showAll ? null : pts[active];
      const xs = q ? [home.x, q.x] : [0, VIEW.w], ys = q ? [home.y, q.y] : [0, VIEW.h];
      const dx = Math.max(...xs) - Math.min(...xs), dy = Math.max(...ys) - Math.min(...ys);
      // leave room around both points so pins and long names never touch the edges
      let w = q ? Math.max(dx * 1.9, (dy * 1.9) / R, 380) : VIEW.w + 20;
      let h = w * R;
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
      target = [cx - w / 2, cy - h / 2, w, h];
    }
    const from = vbRef.current.slice();
    const t0 = performance.now(), dur = isPhone ? 750 : 0;
    let raf = 0;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const step = (now) => {
      const t = dur ? Math.min(1, (now - t0) / dur) : 1;
      const v = from.map((f, i) => f + (target[i] - f) * ease(t));
      vbRef.current = v;
      svg.setAttribute('viewBox', v.map((n) => n.toFixed(1)).join(' '));
      svg.style.setProperty('--z', isPhone ? (v[2] / 440).toFixed(3) : '1');
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, isPhone, showAll, home, pts]);

  const goTo = (id) => {
    setActive(id);
    const card = cardRefs.current[id];
    const list = listRef.current;
    if (!card || !list) return;
    if (window.matchMedia('(max-width: 899px)').matches) {
      list.scrollTo({ left: card.offsetLeft - (list.clientWidth - card.clientWidth) / 2, behavior: 'smooth' });
    } else {
      const y = card.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.35;
      if (window.__ctLenis) window.__ctLenis.scrollTo(y); else window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const a = byId[active];
  const ap = a && pts[a.id];

  return (
    <section className={`ct-ex${inView ? ' is-in' : ''}`} ref={secRef} id="explore" aria-labelledby="ct-ex-title">
      <div className="nx-wrap">
        <header className="ct-ex__head">
          <p className="nx-eyebrow">Around Moonlit Homestay</p>
          <h2 id="ct-ex-title" className="ct-ex__title">Explore <em>Chikmagalur</em> from our doorstep.</h2>
          <p className="ct-ex__lede">Peaks, waterfalls, lakes and thousand-year-old temples, all within a day trip. Distances are by road from the homestay.</p>
        </header>

        <div className="ct-ex__chips" role="tablist" aria-label="Filter places">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} className={`ct-ex__chip${cat === c.id ? ' is-on' : ''}`} onClick={() => setCat(c.id)}>
              <Icon cat={c.id} />
              <span className="ct-ex__chipfull">{c.label}</span>
              <span className="ct-ex__chipshort">{c.short}</span>
              <span className="ct-ex__chipcount">{c.id === 'all' ? PLACES.length : PLACES.filter((p) => p.cat === c.id).length}</span>
            </button>
          ))}
        </div>

        <div className="ct-ex__grid">
          {/* ---------- the map ---------- */}
          <div className="ct-ex__mapwrap">
            <figure className="ct-ex__map" aria-label="Map of places around Moonlit Homestay">
              <svg ref={svgRef} viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} role="img" aria-hidden="true">
                <defs>
                  <radialGradient id="ctExGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0" stopColor="#e0a43a" stopOpacity=".22" />
                    <stop offset="1" stopColor="#e0a43a" stopOpacity="0" />
                  </radialGradient>
                  <pattern id="ctExDots" width="22" height="22" patternUnits="userSpaceOnUse">
                    <circle cx="1.5" cy="1.5" r="1" fill="#f2c25f" opacity=".08" />
                  </pattern>
                </defs>
                <rect x={-600} y={-600} width={VIEW.w + 1200} height={VIEW.h + 1200} fill="url(#ctExDots)" />
                <circle cx={home.x} cy={home.y} r="230" fill="url(#ctExGlow)" />
                {/* distance rings (straight-line) */}
                {[10, 25, 50].map((km, i) => (
                  <g key={km} className="ct-ex__ring" style={{ '--d': `${i * 0.15}s` }}>
                    <circle cx={home.x} cy={home.y} r={km * PX_PER_KM} />
                    <text x={home.x + km * PX_PER_KM * 0.7071 + 4} y={home.y - km * PX_PER_KM * 0.7071 - 4}>{km} km</text>
                  </g>
                ))}
                {/* the Baba Budan hills: a ridge line through the peaks */}
                <path className="ct-ex__ridge" d={(() => {
                  const r = [[13.36, 75.67], [13.390972, 75.72139], [13.421, 75.763], [13.47, 75.80], [13.547, 75.758], [13.56, 75.70]].map(([la, ln]) => project(la, ln));
                  const f = (v) => v.toFixed(0);
                  // smooth line through the peaks: a quadratic start, then smooth continuations
                  const mid = { x: (r[0].x + r[1].x) / 2, y: (r[0].y + r[1].y) / 2 };
                  return `M${f(r[0].x)} ${f(r[0].y)} Q${f(mid.x)} ${f(mid.y + 14)} ${f(r[1].x)} ${f(r[1].y)} ` + r.slice(2).map((q) => `T${f(q.x)} ${f(q.y)}`).join(' ');
                })()} />
                {TOWNS.map((t) => { const p = project(t.lat, t.lng); return <text key={t.name} className={`ct-ex__town${t.ridge ? ' is-ridge' : ''}`} x={p.x} y={p.y}>{t.name}</text>; })}
                {/* route line to the active place */}
                {ap && <path key={active} className="ct-ex__route" d={curve(home, ap)} pathLength="1" />}
                {/* pins */}
                {PLACES.map((p, i) => {
                  const q = pts[p.id];
                  const on = cat === 'all' || p.cat === cat;
                  return (
                    <g key={p.id} className={`ct-ex__pin${p.id === active ? ' is-active' : ''}${on ? '' : ' is-dim'}`}
                      transform={`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`} style={{ '--d': `${0.5 + i * 0.07}s` }}
                      onClick={() => { if (!on) return; setShowAll(false); goTo(p.id); }} onMouseEnter={() => on && setActive(p.id)}>
                      <g className="ct-ex__pinbody"><g className="ct-ex__pinscale">
                        <circle className="ct-ex__pinhit" r="24" />
                        <circle className="ct-ex__pinhalo" r="22" />
                        <g className="ct-ex__badge">
                          <circle className="ct-ex__pindot" r="13" />
                          <g className="ct-ex__pinicon" transform="translate(-8 -8) scale(.6667)" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">{ICONS[p.cat]}</g>
                        </g>
                        <text className="ct-ex__pinlabel" y="-22">{p.short || p.name}</text>
                      </g></g>
                    </g>
                  );
                })}
                {/* the homestay */}
                <g className="ct-ex__home" transform={`translate(${home.x.toFixed(1)} ${home.y.toFixed(1)})`}><g className="ct-ex__pinscale ct-ex__homescale">
                  <circle className="ct-ex__homepulse" r="26" />
                  <circle className="ct-ex__homebase" r="26" />
                  <image href="/images/ct-logo-emblem.png" x="-33" y="-31" width="66" height="58" preserveAspectRatio="xMidYMid meet" />
                  <text className="ct-ex__homelabel" y="44">Moonlit Homestay</text>
                </g></g>
                {/* compass */}
                <g className="ct-ex__compass" transform={`translate(${VIEW.w - 48} 48)`}>
                  <circle r="22" />
                  <path d="M0 -17 5 0 0 17 -5 0Z" />
                  <text y="-26">N</text>
                </g>
              </svg>
              <span className="ct-ex__ncompass" aria-hidden="true">N</span>
              <button type="button" className="ct-ex__allbtn" onClick={() => setShowAll((v) => !v)}>
                {showAll ? 'Zoom to place' : 'All places'}
              </button>
              {a && (
                <figcaption className="ct-ex__mapcap" aria-live="polite">
                  <span className="ct-ex__mapcap-ic"><Icon cat={a.cat} /></span>
                  <span><strong>{a.name}</strong><em>{kmLabel(a)}{a.km ? ' by road' : ''}</em></span>
                </figcaption>
              )}
            </figure>
          </div>

          {/* ---------- the cards ---------- */}
          <p className="ct-ex__swipe" aria-hidden="true">
            <span>Swipe to see more</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </p>
          <ol className="ct-ex__list" ref={listRef}>
            {shown.map((p) => (
              <li key={p.id} data-id={p.id} ref={(el) => { cardRefs.current[p.id] = el; }}
                className={`ct-ex__card${p.id === active ? ' is-active' : ''}`}
                onMouseEnter={() => setActive(p.id)} onFocus={() => setActive(p.id)}>
                <div className="ct-ex__cardtop">
                  <span className="ct-ex__ic"><Icon cat={p.cat} /></span>
                  <span className="ct-ex__km">{kmLabel(p)}</span>
                </div>
                <h3 className="ct-ex__name">{p.name}</h3>
                <p className="ct-ex__text">{p.text}</p>
                <p className="ct-ex__meta">
                  <span>{p.time}</span>
                  {p.tip && <span className="ct-ex__tip">{p.tip}</span>}
                </p>
                <div className="ct-ex__btns">
                  <a className="ct-ex__btn" href={directions(p)} target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                    Directions
                  </a>
                  <a className="ct-ex__btn ct-ex__btn--ghost" href={wa(p)} target="_blank" rel="noopener noreferrer" aria-label={`Plan a trip to ${p.name} on WhatsApp`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>
                    Plan this trip
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* ---------- plan, best time, how to reach ---------- */}
        <div className="ct-ex__plan">
          <div className="ct-ex__days">
            <h3 className="ct-ex__h3">Two easy days from the homestay</h3>
            {DAYS.map((d) => (
              <div className="ct-ex__day" key={d.label}>
                <p className="ct-ex__dayhead"><span>{d.label}</span>{d.title}<em>{d.km}</em></p>
                <ol className="ct-ex__stops">
                  <li className="is-home">Moonlit Homestay</li>
                  {d.stops.map((id) => (
                    <li key={id}><button type="button" onClick={() => { setCat('all'); setTimeout(() => goTo(id), 30); }}>{byId[id].name.split(/[,(]/)[0].trim()}</button></li>
                  ))}
                  <li className="is-home">{d.end}</li>
                </ol>
              </div>
            ))}
            <p className="ct-ex__more">{MORE_DAYS}</p>
          </div>
          <div className="ct-ex__facts">
            <div className="ct-ex__fact">
              <h3 className="ct-ex__h3">Best time to visit</h3>
              <p><strong>September to March:</strong> cool, clear days for the peaks and long drives.</p>
              <p><strong>June to September:</strong> the monsoon, when the waterfalls are at their fullest. Some hill roads close on red-alert days.</p>
            </div>
            <div className="ct-ex__fact">
              <h3 className="ct-ex__h3">Good to know</h3>
              <p>Mullayanagiri and Baba Budangiri need an <a href="https://chikkamagaluru.nic.in/en/tourism/" target="_blank" rel="noopener noreferrer">online booking</a> before you drive up. We are happy to help you book.</p>
              <p>Chikkamagaluru town ≈ 10 km · Mangaluru airport ≈ 148 km · Bengaluru ≈ 260 km by road.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
