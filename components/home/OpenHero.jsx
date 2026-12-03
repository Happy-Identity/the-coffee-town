'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: "window opens to full screen".
  The estate video (a clean loop of the house scenes and the moon) plays normally. Scrolling only changes the frame around it:
  scroll down → the rounded window grows to fill the screen and the title glides apart;
  scroll up → it all goes back. Nothing is frame-stepped, so it stays smooth on any device.
*/

export default function OpenHero() {
  const secRef = useRef(null);
  const winRef = useRef(null);
  const vidRef = useRef(null);
  const topRef = useRef(null);
  const botRef = useRef(null);
  const eyeRef = useRef(null);
  const capRef = useRef(null);
  const cueRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current, win = winRef.current, vid = vidRef.current;
    if (!sec || !win || !vid) return;
    const phone = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
    const start = 0;

    vid.muted = true;
    const begin = () => { try { if (vid.currentTime < start) vid.currentTime = start; } catch (e) {} vid.play().catch(() => {}); };
    vid.addEventListener('loadedmetadata', begin, { once: true });
    vid.addEventListener('ended', () => { vid.currentTime = start; vid.play().catch(() => {}); });
    if (vid.readyState >= 1) begin();

    const clamp = (v) => Math.min(1, Math.max(0, v));
    const ease = (t) => t * t * (3 - 2 * t);
    const part = (p, a, b) => clamp((p - a) / (b - a));

    let queued = false;
    const render = () => {
      queued = false;
      const r = sec.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? clamp(-r.top / run) : 0;
      const vw = window.innerWidth, vh = window.innerHeight;

      // window size: small rounded frame → full screen
      const g = ease(part(p, 0, 0.72));
      const w0 = phone ? vw * 0.78 : Math.min(vw * 0.36, 620);
      const h0 = phone ? vh * 0.34 : w0 * 0.58;
      const cx = vw / 2, cy = phone ? vh * 0.52 : vh * 0.56;
      const w = w0 + (vw - w0) * g, h = h0 + (vh - h0) * g;
      const top = (cy - h0 / 2) * (1 - g), left = (cx - w0 / 2) * (1 - g);
      const right = vw - left - w, bottom = vh - top - h;
      const rad = 22 * (1 - g);
      win.style.clipPath = `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round ${rad.toFixed(1)}px)`;
      vid.style.transform = `scale(${(1.18 - 0.18 * g).toFixed(4)})`;

      // title lines glide apart and fade
      const t = ease(part(p, 0.02, 0.5));
      const spread = phone ? 0.16 : 0.22;
      if (topRef.current) { topRef.current.style.transform = `translate3d(${(-t * vw * spread).toFixed(1)}px, 0, 0)`; topRef.current.style.opacity = (1 - t).toFixed(3); }
      if (botRef.current) { botRef.current.style.transform = `translate3d(${(t * vw * spread).toFixed(1)}px, 0, 0)`; botRef.current.style.opacity = (1 - t).toFixed(3); }
      if (eyeRef.current) eyeRef.current.style.opacity = (1 - ease(part(p, 0, 0.2))).toFixed(3);
      if (cueRef.current) cueRef.current.style.opacity = (1 - ease(part(p, 0, 0.12))).toFixed(3);

      // caption + buttons arrive once the video is full screen
      const c = ease(part(p, 0.74, 0.92));
      if (capRef.current) {
        capRef.current.style.opacity = c.toFixed(3);
        capRef.current.style.transform = `translate3d(0, ${((1 - c) * 36).toFixed(1)}px, 0)`;
        capRef.current.style.pointerEvents = c > 0.5 ? 'auto' : 'none';
      }
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(render); } };
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  return (
    <section className="ct-open" ref={secRef} id="top" aria-label="The Coffee Town">
      <div className="ct-open__stage">
        <div className="ct-open__win" ref={winRef}>
          <video className="ct-open__video" ref={vidRef} muted playsInline autoPlay preload="auto" aria-hidden="true" poster="/images/ct-demo-poster.jpg">
            <source src="/assets/coffee-town-demo-mobile.mp4" type="video/mp4" media="(max-aspect-ratio: 4/5)" />
            <source src="/assets/coffee-town-demo-1080.mp4" type="video/mp4" />
          </video>
          <div className="ct-open__shade" aria-hidden="true" />
        </div>

        <div className="ct-open__title">
          <p className="nx-eyebrow ct-open__eyebrow" ref={eyeRef}>A 4th-generation coffee estate · Chikmagalur</p>
          <h1 className="ct-open__h1">
            <span className="visually-hidden">The Coffee Town — </span>
            <span className="ct-open__line" ref={topRef}>Brewed in the hills.</span>
            <span className="ct-open__line ct-open__line--em" ref={botRef}><em>Best under moonlight.</em></span>
          </h1>
        </div>

        <p className="ct-open__cue" ref={cueRef} aria-hidden="true"><span>Scroll</span><i /></p>

        <div className="ct-open__cap" ref={capRef}>
          <p className="nx-eyebrow">Mullayanagiri · Chikmagalur</p>
          <p className="ct-open__lead">Wake inside a working Arabica plantation at 3,400 ft, walk the estate with the family who grows it, and end the day by the bonfire.</p>
          <div className="ct-open__actions">
            <a className="nx-btn" href="/pages/contact?via=whatsapp">Book your stay</a>
            <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the rooms</a>
          </div>
        </div>
      </div>
    </section>
  );
}
