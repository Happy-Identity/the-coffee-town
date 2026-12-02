import { img, srcset } from '@/lib/images';

/* Section "hero" (nx-hero.liquid) */
export default function Hero() {
  return (
    <>
      <div id="shopify-section-template--ct__hero" className="shopify-section">
        <section className="nx nx-hero ct-intro" data-open-capable="" id="top">
          <div className="nx-hero__media">
            <div className="nx-media ">
              <img src={img("Vector-2.png", 2400)} alt="" srcSet={srcset("Vector-2.png", [480,720,960,1280])} width="1590" height="1020" loading="eager" sizes="100vw" />
            </div>
            {" "}
            <video className="nx-hero__video nx-hero__video--full" muted playsInline preload="auto" aria-hidden="true" poster="/images/hero-poster.jpg" data-hero-video="">
              {/* Tall screens (phones, tablets held upright) get a tall version cut from the full-quality reel,
                  so it isn't stretched; wide screens get the full 1920px video.
                  The video starts when the preloader finishes (see components/ThemeScripts.jsx). */}
              <source src="/assets/coffee-town-hero-mobile.mp4" type="video/mp4" media="(max-aspect-ratio: 4/5)" />
              <source src="/assets/coffee-town-hero-1080.mp4" type="video/mp4" />
            </video>
          </div>
          {" "}
          <div className="nx-hero__word" aria-hidden="true">
            <p className="nx-word" style={{ fontSize: "clamp(46px, 9vw, 128px)" }}>
              <span style={{ "--i": "0" }}>T</span>
              <span style={{ "--i": "1" }}>h</span>
              <span style={{ "--i": "2" }}>e</span>
              <span style={{ "--i": "3" }}>{" "}</span>
              <span style={{ "--i": "4" }}>C</span>
              <span style={{ "--i": "5" }}>o</span>
              <span style={{ "--i": "6" }}>f</span>
              <span style={{ "--i": "7" }}>f</span>
              <span style={{ "--i": "8" }}>e</span>
              <span style={{ "--i": "9" }}>e</span>
              <span style={{ "--i": "10" }}>{" "}</span>
              <span style={{ "--i": "11" }}>T</span>
              <span style={{ "--i": "12" }}>o</span>
              <span style={{ "--i": "13" }}>w</span>
              <span style={{ "--i": "14" }}>n</span>
            </p>
          </div>
          {" "}
          <div className="nx-hero__overlay"></div>
          {" "}
          <p className="nx-hero__logo" aria-hidden="true">The Coffee Town</p>
          {" "}
          <div className="nx-hero__line" aria-hidden="true"></div>
          {" "}
          <div className="nx-wrap nx-hero__inner">
            <div className="nx-hero__row">
              <div className="nx-hero__text">
                <p className="nx-eyebrow" data-open-step="" style={{ "--d": "2.9s" }}>A 4th-generation coffee estate · Chikmagalur</p>
                {" "}
                <h1 className="nx-title" data-open-step="" style={{ "--d": "2.95s", fontSize: "clamp(38px, 5.33vw, 64px)" }}>
                  <span className="visually-hidden">{"The Coffee Town — "}</span>
                  {"Brewed in the hills. "}
                  <em>Best under moonlight.</em>
                </h1>
                {" "}
                <p className="nx-hero__lead" data-open-step="" style={{ "--d": "3.4s" }}>Wake inside a working Arabica plantation at 3,400 ft, walk the estate with the family who grows it, and end the day by the bonfire under a sky with no city lights.</p>
              </div>
              {" "}
              <div className="nx-hero__meta" data-open-step="" style={{ "--d": "3.7s" }}>
                <span>3,400 ft above sea level</span>
                <span>Near Mullayanagiri, Chikmagalur</span>
                <span>4th-generation estate</span>
              </div>
            </div>
            {" "}
            <form className="nx-book" action="/pages/contact" method="get" data-open-step="" style={{ "--d": "3.35s" }}>
              <div className="nx-book__field">
                <label htmlFor="NxIn">Check-in</label>
                <input id="NxIn" type="date" name="arrival" />
              </div>
              {" "}
              <div className="nx-book__field">
                <label htmlFor="NxOut">Check-out</label>
                <input id="NxOut" type="date" name="departure" />
              </div>
              {" "}
              <div className="nx-book__field">
                <label htmlFor="NxGuests">Guests</label>
                {" "}
                <select id="NxGuests" name="guests" defaultValue="2 adults">
                  <option>1 adult</option>
                  <option>2 adults</option>
                  <option>3 adults</option>
                  <option>4 adults</option>
                  <option>2 adults + 1 child</option>
                  <option>2 adults + 2 children</option>
                </select>
              </div>
              {" "}
              <div className="nx-book__field">
                <label htmlFor="NxRoom">Stay</label>
                {" "}
                <select id="NxRoom" name="room">
                  <option>Any stay</option>
                  <option>Estate Double Room</option>
                  <option>Cosy Couple Room</option>
                  <option>Group Hall</option>
                </select>
              </div>
              {" "}
              <button className="nx-btn" type="submit">Check availability</button>
            </form>
            {" "}
            <div className="nx-hero__cue" data-open-step="" style={{ "--d": "4.25s" }} aria-hidden="true">
              <span></span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
