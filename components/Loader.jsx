/*
  Preloader: plays the gold logo intro video once per browser session, on desktop and mobile.
  - Video: public/assets/coffee-town-intro.mp4 (4 seconds). Poster: public/images/intro-poster.jpg
  - Styles: "Preloader video" in app/styles/fixes.css
  It is plain HTML on purpose: its script removes it before React starts, so React must not manage it.
  Add ?nx-noloader to any URL to skip it while testing.
*/
const html = `
<div class="nx-loader nx-loader--video" id="NxLoader" role="status" aria-label="The Coffee Town">
  <video class="nx-loader__video" src="/assets/coffee-town-intro.mp4" poster="/images/intro-poster.jpg"
         muted autoplay playsinline preload="auto" aria-hidden="true"></video>
  <div class="nx-loader__bar" aria-hidden="true"><span></span></div>
</div>
<script>
  (function () {
    var el = document.getElementById('NxLoader'); if (!el) return;
    var seen = false; try { seen = sessionStorage.getItem('nxLoaded') === '1'; } catch (e) {}
    if (seen || location.search.indexOf('nx-noloader') > -1) { el.remove(); return; }
    document.documentElement.classList.add('nx-loading');
    var video = el.querySelector('video'), done = false, LENGTH = 4000, MAX = 7000;
    el.style.setProperty('--nx-loader-time', (LENGTH / 1000) + 's');
    video.muted = true;
    function finish() {
      if (done) return; done = true;
      el.classList.add('is-done'); document.documentElement.classList.remove('nx-loading');
      try { sessionStorage.setItem('nxLoaded', '1'); } catch (e) {}
      setTimeout(function () { el.remove(); }, 1100);
    }
    video.addEventListener('ended', finish);
    var p = video.play && video.play();
    if (p && p.catch) p.catch(function () { setTimeout(finish, 1800); }); // autoplay blocked: don't keep people waiting
    setTimeout(finish, MAX); // safety net on slow connections
  })();
</script>`;

export default function Loader() {
  return <div className="nx-loader-root" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />;
}
