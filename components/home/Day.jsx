import { img, srcset } from '@/lib/images';

/* Section "day" (nx-day.liquid) */
export default function Day() {
  return (
    <>
      <div id="shopify-section-template--ct__day" className="shopify-section">
        <section className="nx nx-pad nx-day" id="a-day">
          <div className="nx-wrap">
            <div className="nx-day__head">
              <div className="nx-head__title" style={{ display: "grid", gap: "28px" }}>
                <p className="nx-eyebrow" data-nx-reveal="">07 · A day at Coffee Town</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"From first light to "}
                  <em>the last ember.</em>
                </h2>
              </div>
              {" "}
              <p className="nx-body-s" data-nx-reveal="">Select any photograph to see it larger.</p>
            </div>
            {" "}
            <div className="nx-day__now" aria-hidden="true">
              <span className="nx-numeral" data-day-now="">07:00</span>
              {" "}
              <span className="nx-meta" data-day-part="">Morning</span>
              {" "}
              <span className="nx-meta" data-day-count="" style={{ marginLeft: "auto" }}>01 / 06</span>
            </div>
          </div>
          {" "}
          <div className="nx-day__track" tabIndex="0" aria-label="07 · A day at Coffee Town" data-nx-native-scroll="">
            <figure className="nx-frame nx-frame--landscape is-current" style={{ margin: "0" }} data-time="07:00" data-part="Morning">
              <button type="button" className="nx-card" data-cursor-label="Enlarge +" aria-label="Enlarge: The first cup" data-full="/images/day-morning-mist.jpg" data-alt="The homestay balcony in the morning mist" data-caption="07:00 · The first cup">
                <div className="nx-media ">
                  <img src="/images/day-morning-mist.jpg" alt="The homestay balcony in the morning mist" width="1600" height="1080" loading="lazy" sizes="(min-width: 990px) 630px, 80vw" />
                </div>
              </button>
              {" "}
              <figcaption style={{ display: "grid", gap: "8px" }}>
                <span className="nx-meta">07:00 · Morning</span>
                {" "}
                <span className="nx-h3" style={{ fontWeight: "300", fontSize: "26px" }}>The first cup</span>
                {" "}
                <span className="nx-body-s">Brass filter coffee on the balcony as the mist lifts off the valley.</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="nx-frame nx-frame--portrait" style={{ margin: "0" }} data-time="08:30" data-part="Breakfast">
              <button type="button" className="nx-card" data-cursor-label="Enlarge +" aria-label="Enlarge: The Malnad table" data-full={img("Vector-4.png", 2400)} data-alt="" data-caption="08:30 · The Malnad table">
                <div className="nx-media ">
                  <img src={img("Vector-4.png", 2400)} alt="" srcSet={srcset("Vector-4.png", [480,720,960])} width="1200" height="720" loading="lazy" sizes="(min-width: 990px) 630px, 80vw" />
                </div>
              </button>
              {" "}
              <figcaption style={{ display: "grid", gap: "8px" }}>
                <span className="nx-meta">08:30 · Breakfast</span>
                {" "}
                <span className="nx-h3" style={{ fontWeight: "300", fontSize: "26px" }}>The Malnad table</span>
                {" "}
                <span className="nx-body-s">A fresh Malnad breakfast from heirloom family recipes.</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="nx-frame nx-frame--landscape" style={{ margin: "0" }} data-time="10:00" data-part="Late morning">
              <button type="button" className="nx-card" data-cursor-label="Enlarge +" aria-label="Enlarge: The plantation" data-full={img("Vector-2_0db6d2a6-f6a1-45d8-a575-d67e015b867b.png", 2400)} data-alt="" data-caption="10:00 · The plantation">
                <div className="nx-media ">
                  <img src={img("Vector-2_0db6d2a6-f6a1-45d8-a575-d67e015b867b.png", 2400)} alt="" srcSet={srcset("Vector-2_0db6d2a6-f6a1-45d8-a575-d67e015b867b.png", [480])} width="600" height="440" loading="lazy" sizes="(min-width: 990px) 630px, 80vw" />
                </div>
              </button>
              {" "}
              <figcaption style={{ display: "grid", gap: "8px" }}>
                <span className="nx-meta">10:00 · Late morning</span>
                {" "}
                <span className="nx-h3" style={{ fontWeight: "300", fontSize: "26px" }}>The plantation</span>
                {" "}
                <span className="nx-body-s">A slow walk under silver oak with the planter.</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="nx-frame nx-frame--portrait" style={{ margin: "0" }} data-time="16:00" data-part="Afternoon">
              <button type="button" className="nx-card" data-cursor-label="Enlarge +" aria-label="Enlarge: The roastery" data-full={img("Vector-1.png", 2400)} data-alt="" data-caption="16:00 · The roastery">
                <div className="nx-media ">
                  <img src={img("Vector-1.png", 2400)} alt="" srcSet={srcset("Vector-1.png", [480,720,960,1280,1600])} width="1860" height="1020" loading="lazy" sizes="(min-width: 990px) 630px, 80vw" />
                </div>
              </button>
              {" "}
              <figcaption style={{ display: "grid", gap: "8px" }}>
                <span className="nx-meta">16:00 · Afternoon</span>
                {" "}
                <span className="nx-h3" style={{ fontWeight: "300", fontSize: "26px" }}>The roastery</span>
                {" "}
                <span className="nx-body-s">{"Cupping the season's lots with the head roaster."}</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="nx-frame nx-frame--landscape" style={{ margin: "0" }} data-time="19:00" data-part="Evening">
              <button type="button" className="nx-card" data-cursor-label="Enlarge +" aria-label="Enlarge: The bonfire" data-full="/images/day-evening-house.jpg" data-alt="The homestay in the evening light" data-caption="19:00 · The bonfire">
                <div className="nx-media ">
                  <img src="/images/day-evening-house.jpg" alt="The homestay in the evening light" width="1360" height="800" loading="lazy" sizes="(min-width: 990px) 630px, 80vw" />
                </div>
              </button>
              {" "}
              <figcaption style={{ display: "grid", gap: "8px" }}>
                <span className="nx-meta">19:00 · Evening</span>
                {" "}
                <span className="nx-h3" style={{ fontWeight: "300", fontSize: "26px" }}>The bonfire</span>
                {" "}
                <span className="nx-body-s">Estate-wood fires and local snacks under cool skies.</span>
              </figcaption>
            </figure>
            {" "}
            <figure className="nx-frame nx-frame--portrait" style={{ margin: "0" }} data-time="22:00" data-part="Night">
              <button type="button" className="nx-card" data-cursor-label="Enlarge +" aria-label="Enlarge: The stars" data-full="/images/day-night-moon.jpg" data-alt="The moon over the estate at night" data-caption="22:00 · The stars">
                <div className="nx-media ">
                  <img src="/images/day-night-moon.jpg" alt="The moon over the estate at night" width="690" height="920" loading="lazy" sizes="(min-width: 990px) 630px, 80vw" />
                </div>
              </button>
              {" "}
              <figcaption style={{ display: "grid", gap: "8px" }}>
                <span className="nx-meta">22:00 · Night</span>
                {" "}
                <span className="nx-h3" style={{ fontWeight: "300", fontSize: "26px" }}>The stars</span>
                {" "}
                <span className="nx-body-s">Zero light pollution at 3,400 ft, and one more pour-over.</span>
              </figcaption>
            </figure>
          </div>
          {" "}
          <div className="nx-wrap">
            <div className="nx-ruler">
              <button type="button" aria-current="true">07:00</button>
              <button type="button" aria-current="false">08:30</button>
              <button type="button" aria-current="false">10:00</button>
              <button type="button" aria-current="false">16:00</button>
              <button type="button" aria-current="false">19:00</button>
              <button type="button" aria-current="false">22:00</button>
            </div>
          </div>
          {" "}
          <div className="nx-lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Photograph">
            <button type="button" className="nx-lightbox__close" aria-label="Close">×</button>
            {" "}
            <figure style={{ margin: "0", textAlign: "center" }}>
              <img alt="" />
              <figcaption></figcaption>
            </figure>
          </div>
        </section>
      </div>
    </>
  );
}
