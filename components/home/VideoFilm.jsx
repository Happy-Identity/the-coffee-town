'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: scroll-triggered real video (no sound).
  The section holds still while you scroll. Each step of scrolling plays the estate video forward, at its
  natural speed, to the next scene: coffee cherries → sunrise over the estate → the misty plantation →
  the house by day → the same house at night.
  Scrolling up plays it backward to the previous scene (a pre-reversed copy of the video, so it is just as
  smooth). After the night scene the golden emblem settles in with the booking buttons.
*/
const FWD = '/assets/ct-estate-fwd.mp4';
const REV = '/assets/ct-estate-rev.mp4';
const D = 10.566;                     // length of the video in seconds
const STOPS = [0.7, 3.3, 4.9, 6.8, 10.45]; // where the video rests for each scene
const STEPS = [0.12, 0.3, 0.48, 0.66, 0.84]; // scroll progress at which the next scene starts (last one = emblem)

export default function VideoFilm() {
  const secRef = useRef(null);
  const fwdRef = useRef(null);
  const revRef = useRef(null);
  const capRefs = useRef([]);
  const finRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current, fwd = fwdRef.current, rev = revRef.current;
    if (!sec || !fwd || !rev) return;
    [fwd, rev].forEach((v) => { v.muted = true; v.playsInline = true; });

    let target = 0;          // video time we want to reach
    let active = fwd;        // element currently on screen
    let switching = false;
    let raf = 0;
    let scene = -1;

    const now = () => (active === fwd ? fwd.currentTime : D - rev.currentTime);
    const show = (el) => {
      active = el;
      fwd.style.opacity = el === fwd ? '1' : '0';
      rev.style.opacity = el === rev ? '1' : '0';
    };
    const seekThen = (el, t, done) => {
      switching = true;
      const ok = () => { el.removeEventListener('seeked', ok); switching = false; done(); };
      el.addEventListener('seeked', ok);
      el.currentTime = Math.min(Math.max(t, 0), D - 0.01);
    };

    const loop = () => {
      raf = 0;
      if (switching) { raf = requestAnimationFrame(loop); return; }
      const t = now();
      const gap = target - t;
      if (Math.abs(gap) < 0.04) {
        fwd.pause(); rev.pause();
        return;
      }
      if (gap > 0 && active !== fwd) {
        rev.pause();
        seekThen(fwd, t, () => { show(fwd); });
        raf = requestAnimationFrame(loop); return;
      }
      if (gap < 0 && active !== rev) {
        fwd.pause();
        seekThen(rev, D - t, () => { show(rev); });
        raf = requestAnimationFrame(loop); return;
      }
      // natural speed; a little faster only when several scenes behind
      active.playbackRate = Math.min(2.2, Math.max(1, Math.abs(gap) / 1.6));
      if (active.paused) active.play().catch(() => {});
      // stop exactly on the scene, never overshoot
      const t2 = now();
      if ((gap > 0 && t2 >= target) || (gap < 0 && t2 <= target)) {
        active.pause();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const go = (t) => { target = t; if (!raf) raf = requestAnimationFrame(loop); };

    const setScene = (i) => {
      if (i === scene) return;
      scene = i;
      capRefs.current.forEach((el, k) => { if (el) el.classList.toggle('is-on', k === i); });
      if (finRef.current) finRef.current.classList.toggle('is-on', i === STOPS.length);
      go(STOPS[Math.min(i, STOPS.length - 1)]);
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

    fwd.addEventListener('loadedmetadata', () => { try { if (fwd.paused && fwd.currentTime < STOPS[0]) fwd.currentTime = STOPS[0]; } catch (e) {} }, { once: true });
    show(fwd);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('ct-on-film');
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const cap = (i) => (el) => { capRefs.current[i] = el; };

  return (
    <section className="ct-vf" ref={secRef} id="top" aria-label="The Coffee Town: a journey through the estate">
      <div className="ct-vf__stage">
        <video className="ct-vf__video" ref={fwdRef} src={FWD} muted playsInline preload="auto" poster="/images/ct-scene-cherries.webp" aria-hidden="true" />
        <video className="ct-vf__video" ref={revRef} src={REV} muted playsInline preload="auto" aria-hidden="true" style={{ opacity: 0 }} />
        <div className="ct-vf__shade" aria-hidden="true" />

        <div className="ct-vf__cap is-on" ref={cap(0)}>
          <p className="nx-eyebrow">A 4th-generation coffee estate · Chikmagalur</p>
          <h1 className="nx-display"><span className="visually-hidden">The Coffee Town — </span>Grown on the slopes of <em>Mullayanagiri.</em></h1>
          <p className="ct-film__cue"><span>Scroll to explore</span><i aria-hidden="true" /></p>
        </div>
        <div className="ct-vf__cap" ref={cap(1)}>
          <p className="nx-eyebrow">Into the estate</p>
          <h2 className="nx-display">Arabica at 3,400 ft, <em>wrapped in morning mist.</em></h2>
        </div>
        <div className="ct-vf__cap" ref={cap(2)}>
          <p className="nx-eyebrow">Walk the plantation</p>
          <h2 className="nx-display">Trails through the coffee, <em>mist on every slope.</em></h2>
        </div>
        <div className="ct-vf__cap" ref={cap(3)}>
          <p className="nx-eyebrow">Your home on the estate</p>
          <h2 className="nx-display">A two-storey family house, <em>right in the plantation.</em></h2>
        </div>
        <div className="ct-vf__cap" ref={cap(4)}>
          <p className="nx-eyebrow">Evening on the estate</p>
          <h2 className="nx-display">Golden evenings, <em>moonlit nights.</em></h2>
        </div>

        <div className="ct-vf__finale" ref={finRef}>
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
