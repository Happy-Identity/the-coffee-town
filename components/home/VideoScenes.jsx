'use client';
import { useEffect, useRef } from 'react';

/*
  DEMO hero: one scroll = one scene, played by the browser's own video player (no sound).
  Scroll once (wheel flick, trackpad swipe, phone swipe or arrow key) and the estate video plays smoothly
  to the next scene and stops; scroll up once and a reversed copy plays smoothly back to the previous scene.
  Nothing is redrawn frame by frame, so it stays as smooth as a normal video.
  Scenes: coffee cherries → sunrise over the estate → the misty plantation → the house by day →
  the house at night → the golden emblem with the booking buttons. After the emblem the page scrolls on.
*/
const FWD = '/assets/ct-estate-fwd.mp4';
const REV = '/assets/ct-estate-rev.mp4';
const D = 10.566;                          // video length (s)
const STOPS = [0.7, 3.3, 4.9, 6.8, 10.45]; // where the video rests for each scene
const SCENES = STOPS.length + 1;           // + the emblem finale
const GLIDE = 1.9;                         // seconds a scene change takes (long stretches play a little faster)

export default function VideoScenes() {
  const secRef = useRef(null);
  const fwdRef = useRef(null);
  const revRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current, fwd = fwdRef.current, rev = revRef.current;
    if (!sec || !fwd || !rev) return;
    [fwd, rev].forEach((v) => { v.muted = true; v.playsInline = true; });

    // ---------- video engine: play forward / backward to a time, then stop exactly there ----------
    let active = fwd, target = STOPS[0], raf = 0, switching = false, rate = 1;
    const now = () => (active === fwd ? fwd.currentTime : D - rev.currentTime);
    const show = (el) => { active = el; fwd.style.opacity = el === fwd ? '1' : '0'; rev.style.opacity = el === rev ? '1' : '0'; };
    const seekThen = (el, t, done) => {
      switching = true;
      const ok = () => { el.removeEventListener('seeked', ok); switching = false; done(); };
      el.addEventListener('seeked', ok);
      el.currentTime = Math.min(Math.max(t, 0), D - 0.02);
    };
    const loop = () => {
      raf = 0;
      if (switching) { raf = requestAnimationFrame(loop); return; }
      const t = now(), gap = target - t;
      if (Math.abs(gap) < 0.03) { fwd.pause(); rev.pause(); return; }
      if (gap > 0 && active !== fwd) { rev.pause(); seekThen(fwd, t, () => show(fwd)); raf = requestAnimationFrame(loop); return; }
      if (gap < 0 && active !== rev) { fwd.pause(); seekThen(rev, D - t, () => show(rev)); raf = requestAnimationFrame(loop); return; }
      active.playbackRate = rate;
      if (active.paused) active.play().catch(() => {});
      const t2 = now();
      if ((gap > 0 && t2 >= target) || (gap < 0 && t2 <= target)) { active.pause(); return; }
      raf = requestAnimationFrame(loop);
    };
    const playTo = (t) => {
      target = t;
      const dist = Math.abs(t - now());
      rate = Math.min(2.4, Math.max(1, dist / GLIDE));
      if (!raf) raf = requestAnimationFrame(loop);
      return dist / rate; // seconds the move takes
    };

    // ---------- scenes ----------
    let scene = 0;
    const paint = (i) => {
      sec.dataset.scene = String(i);
      sec.querySelectorAll('[data-i]').forEach((el) => el.classList.toggle('is-on', +el.dataset.i === i));
      sec.querySelector('.ct-vs__finale').classList.toggle('is-on', i === SCENES - 1);
    };
    const geo = () => {
      const r = sec.getBoundingClientRect();
      return { r, top: window.scrollY + r.top, run: sec.offsetHeight - window.innerHeight };
    };
    const pinned = () => { const { r } = geo(); return r.top <= 2 && r.bottom >= window.innerHeight - 2; };
    const sceneFromScroll = () => {
      const { r, run } = geo();
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
      return Math.round(p * (SCENES - 1));
    };
    const easeIO = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
    const scrollToY = (y, dur) => {
      const lenis = window.__ctLenis;
      if (lenis) { lenis.scrollTo(y, { duration: dur, easing: easeIO, force: true, lock: true }); return; }
      const y0 = window.scrollY, t0 = performance.now();
      const f = (n) => { const t = Math.min(1, (n - t0) / (dur * 1000)); window.scrollTo(0, y0 + (y - y0) * easeIO(t)); if (t < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    };

    let busy = false, cool = 0, busyTimer = 0;
    const goScene = (i) => {
      scene = i;
      paint(i);
      const secs = i < STOPS.length ? playTo(STOPS[i]) : 1.1; // the finale is a fade, not video
      const { top, run } = geo();
      scrollToY(Math.round(top + (i / (SCENES - 1)) * run), Math.max(0.9, secs));
      busy = true;
      clearTimeout(busyTimer);
      busyTimer = setTimeout(() => { busy = false; cool = performance.now() + 300; }, Math.max(900, secs * 1000) + 150);
    };
    const step = (dir) => {
      if (!pinned()) return false;
      const j = scene + dir;
      if (j < 0 || j >= SCENES) return false; // before the first scene / after the emblem: normal page scrolling
      goScene(j);
      return true;
    };

    // one gesture = one step (ignore the momentum tail of the same flick)
    let lastWheel = 0, gestureStepped = false;
    const onWheel = (e) => {
      const t = performance.now(), fresh = t - lastWheel > 260;
      lastWheel = t;
      if (fresh) gestureStepped = false;
      if (!pinned()) return;
      const block = () => { e.preventDefault(); e.stopPropagation(); };
      if (busy || t < cool) { block(); return; }
      if (!fresh) { if (gestureStepped) block(); return; }
      if (Math.abs(e.deltaY) < 2) return;
      if (step(e.deltaY > 0 ? 1 : -1)) { gestureStepped = true; block(); }
    };
    const onKey = (e) => {
      const down = ['ArrowDown', 'PageDown', ' '].includes(e.key), up = ['ArrowUp', 'PageUp'].includes(e.key);
      if ((!down && !up) || (e.target && /input|textarea|select/i.test(e.target.tagName)) || !pinned()) return;
      if (busy) { e.preventDefault(); return; }
      if (step(down ? 1 : -1)) e.preventDefault();
    };
    let ty = null;
    const onTouchStart = (e) => { ty = e.touches[0].clientY; };
    const onTouchMove = (e) => {
      if (!pinned() || ty === null) return;
      const dy = ty - e.touches[0].clientY;
      if (busy || (dy > 0 && scene < SCENES - 1) || (dy < 0 && scene > 0)) e.preventDefault();
    };
    const onTouchEnd = (e) => {
      if (ty === null) return;
      const dy = ty - (e.changedTouches[0] ? e.changedTouches[0].clientY : ty);
      ty = null;
      if (busy || Math.abs(dy) < 30) return;
      step(dy > 0 ? 1 : -1);
    };
    // if the visitor arrives some other way (links, scrollbar, coming back up the page), match the scene to the scroll
    let settle = 0;
    const onScroll = () => {
      const { r } = geo();
      document.documentElement.classList.toggle('ct-on-film', r.top <= 1 && r.bottom > window.innerHeight * 0.6);
      if (busy) return;
      clearTimeout(settle);
      settle = setTimeout(() => {
        if (busy) return;
        const i = sceneFromScroll();
        if (i !== scene) { scene = i; paint(i); if (i < STOPS.length) playTo(STOPS[i]); }
      }, 120);
    };

    fwd.addEventListener('loadedmetadata', () => { try { if (fwd.paused && fwd.currentTime < STOPS[0]) fwd.currentTime = STOPS[0]; } catch (e) {} }, { once: true });
    show(fwd);
    paint(0);
    onScroll();
    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(busyTimer); clearTimeout(settle);
      document.documentElement.classList.remove('ct-on-film');
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="ct-vs" ref={secRef} id="top" data-scene="0" aria-label="The Coffee Town: a journey through the estate">
      <div className="ct-vs__stage">
        <video className="ct-vs__video" ref={fwdRef} src={FWD} muted playsInline preload="auto" poster="/images/ct-scene-cherries.webp" aria-hidden="true" />
        <video className="ct-vs__video" ref={revRef} src={REV} muted playsInline preload="auto" aria-hidden="true" style={{ opacity: 0 }} />
        <div className="ct-vs__shade" aria-hidden="true" />

        <div className="ct-vs__cap is-on" data-i="0">
          <p className="nx-eyebrow">A 4th-generation coffee estate · Chikmagalur</p>
          <h1 className="nx-display"><span className="visually-hidden">The Coffee Town — </span>Grown on the slopes of <em>Mullayanagiri.</em></h1>
          <p className="ct-film__cue"><span>Scroll to explore</span><i aria-hidden="true" /></p>
        </div>
        <div className="ct-vs__cap" data-i="1">
          <p className="nx-eyebrow">Into the estate</p>
          <h2 className="nx-display">Arabica at 3,400 ft, <em>wrapped in morning mist.</em></h2>
        </div>
        <div className="ct-vs__cap" data-i="2">
          <p className="nx-eyebrow">Walk the plantation</p>
          <h2 className="nx-display">Trails through the coffee, <em>mist on every slope.</em></h2>
        </div>
        <div className="ct-vs__cap" data-i="3">
          <p className="nx-eyebrow">Your home on the estate</p>
          <h2 className="nx-display">A two-storey family house, <em>right in the plantation.</em></h2>
        </div>
        <div className="ct-vs__cap" data-i="4">
          <p className="nx-eyebrow">Evening on the estate</p>
          <h2 className="nx-display">Golden evenings, <em>moonlit nights.</em></h2>
        </div>

        <div className="ct-vs__finale">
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
