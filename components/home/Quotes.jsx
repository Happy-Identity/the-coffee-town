import { img } from '@/lib/images';

/* Section "quotes" (nx-quotes.liquid) */
export default function Quotes() {
  return (
    <>
      <div id="shopify-section-template--ct__quotes" className="shopify-section">
        <section className="nx nx-pad nx-quotes" id="in-their-words">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">06 · Guest notes</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Notes from "}
                  <em>our guests.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <div className="nx-body-s" data-nx-reveal="">
                  <p>What guests remember: plantation mornings, bonfire nights and hosts who treat you like family.</p>
                </div>
              </div>
            </div>
            {" "}
            <div className="nx-quotes__frame">
              <div className="nx-quotes__photo">
                <div className="nx-media">
                  <img src={img("day-morning-mist.jpg")} alt="" width="1600" height="1080" loading="lazy" className="is-active" />
                  <img src={img("Vector-4.png", 900)} alt="" width="1200" height="720" loading="lazy" />
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg")} alt="" width="1600" height="747" loading="lazy" />
                </div>
              </div>
              {" "}
              <div className="nx-quotes__text" aria-live="polite">
                <figure className="nx-quote-slide" style={{ margin: "0" }}>
                  <blockquote style={{ margin: "0" }}>
                    <p className="nx-quote">Waking up inside a working coffee plantation and ending the night by the bonfire under moonlight was unforgettable.</p>
                  </blockquote>
                  {" "}
                  <figcaption className="nx-quote-who">
                    <strong>{"Ananya & Karthik"}</strong>
                    <span className="nx-body-s">Bengaluru</span>
                  </figcaption>
                </figure>
                {" "}
                <figure className="nx-quote-slide" style={{ margin: "0" }} hidden>
                  <blockquote style={{ margin: "0" }}>
                    <p className="nx-quote">The 4th-generation hosts treat you like family. The estate trail walk and fresh filter coffee every morning beat any luxury resort.</p>
                  </blockquote>
                  {" "}
                  <figcaption className="nx-quote-who">
                    <strong>Rohan Mehta</strong>
                    <span className="nx-body-s">Mumbai</span>
                  </figcaption>
                </figure>
                {" "}
                <figure className="nx-quote-slide" style={{ margin: "0" }} hidden>
                  <blockquote style={{ margin: "0" }}>
                    <p className="nx-quote">Pet-friendly, zero middleman commission on direct booking, and the clearest night skies near Mullayanagiri. We will be back every monsoon.</p>
                  </blockquote>
                  {" "}
                  <figcaption className="nx-quote-who">
                    <strong>Priya S.</strong>
                    <span className="nx-body-s">Chennai</span>
                  </figcaption>
                </figure>
                {" "}
                <div className="nx-quotes__nav">
                  <button type="button" className="nx-arrow" data-step="-1" aria-label="Previous note">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                      <path d="M20 12H4M10 6l-6 6 6 6"></path>
                    </svg>
                  </button>
                  {" "}
                  <button type="button" className="nx-arrow" data-step="1" aria-label="Next note">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                      <path d="M4 12h16M14 6l6 6-6 6"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
