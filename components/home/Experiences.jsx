import { img, srcset } from '@/lib/images';

/* Section "experiences" (nx-experiences.liquid) */
export default function Experiences() {
  return (
    <>
      <div id="shopify-section-template--ct__experiences" className="shopify-section">
        <section className="nx nx-exp" id="experiences">
          <div className="nx-wrap" style={{ paddingTop: "var(--nx-pad)" }}>
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">04 · Experiences</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Estate by day, "}
                  <em>moonlight by night.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <div className="nx-body-s" data-nx-reveal="">
                  <p>Walk the coffee with the planter at first light, taste the season’s roast, sit down to a Malnad breakfast from family recipes and finish by the fire. Everything can be arranged; nothing is required.</p>
                </div>
              </div>
            </div>
          </div>
          {" "}
          <div className="nx-exp__runway">
            <div className="nx-exp__stage">
              <div className="nx-wrap">
                <div className="nx-exp__grid">
                  <div className="nx-exp__photos">
                    <a className="nx-exp__photo is-active" id="NxExp-chapter_1" role="tabpanel" aria-labelledby="NxExpTab-chapter_1" href="#" data-cursor-label="Explore">
                      <div className="nx-media nx-scrim">
                        <img src={img("Vector-2_0db6d2a6-f6a1-45d8-a575-d67e015b867b.png", 2400)} alt="" srcSet={srcset("Vector-2_0db6d2a6-f6a1-45d8-a575-d67e015b867b.png", [480])} width="600" height="440" loading="lazy" sizes="(min-width: 990px) 588px, 100vw" />
                      </div>
                      {" "}
                      <div className="nx-exp__copy">
                        <h3 className="nx-h2l" style={{ "--i": "0" }}>Morning Plantation Walk</h3>
                        {" "}
                        <p className="nx-label" style={{ "--i": "1", color: "var(--nx-on-dark)" }}>Mornings · With the planter</p>
                        {" "}
                        <p className="nx-body-s" style={{ "--i": "2" }}>Walk the shade-grown Arabica blocks under native silver oak and pepper vines, from the canopy to the sun-drying patios.</p>
                      </div>
                    </a>
                    {" "}
                    <a className="nx-exp__photo" id="NxExp-chapter_2" role="tabpanel" aria-labelledby="NxExpTab-chapter_2" href="#" data-cursor-label="Explore">
                      <div className="nx-media nx-scrim">
                        <img src={img("Vector-4.png", 2400)} alt="" srcSet={srcset("Vector-4.png", [480,720,960])} width="1200" height="720" loading="lazy" sizes="(min-width: 990px) 588px, 100vw" />
                      </div>
                      {" "}
                      <div className="nx-exp__copy">
                        <h3 className="nx-h2l" style={{ "--i": "0" }}>Malnad Estate Dining</h3>
                        {" "}
                        <p className="nx-label" style={{ "--i": "1", color: "var(--nx-on-dark)" }}>Breakfast daily · Estate filter coffee</p>
                        {" "}
                        <p className="nx-body-s" style={{ "--i": "2" }}>Traditional Malnad breakfasts and heirloom family recipes, with fresh estate filter coffee every morning.</p>
                      </div>
                    </a>
                    {" "}
                    <a className="nx-exp__photo" id="NxExp-chapter_3" role="tabpanel" aria-labelledby="NxExpTab-chapter_3" href="#" data-cursor-label="Explore">
                      <div className="nx-media nx-scrim">
                        <img src={img("Vector-2.png", 2400)} alt="" srcSet={srcset("Vector-2.png", [480,720,960,1280])} width="1590" height="1020" loading="lazy" sizes="(min-width: 990px) 588px, 100vw" />
                      </div>
                      {" "}
                      <div className="nx-exp__copy">
                        <h3 className="nx-h2l" style={{ "--i": "0" }}>Bonfire Evenings</h3>
                        {" "}
                        <p className="nx-label" style={{ "--i": "1", color: "var(--nx-on-dark)" }}>After dusk · Stargazing sit-out</p>
                        {" "}
                        <p className="nx-body-s" style={{ "--i": "2" }}>Estate-wood fires under cool Chikmagalur skies with local snacks, then hot pour-overs at the stargazing sit-out.</p>
                      </div>
                    </a>
                    {" "}
                    <a className="nx-exp__photo" id="NxExp-chapter_4" role="tabpanel" aria-labelledby="NxExpTab-chapter_4" href="#" data-cursor-label="Explore">
                      <div className="nx-media nx-scrim">
                        <img src={img("Vector_4.png", 2400)} alt="" srcSet={srcset("Vector_4.png", [480,720,960])} width="1124" height="1284" loading="lazy" sizes="(min-width: 990px) 588px, 100vw" />
                      </div>
                      {" "}
                      <div className="nx-exp__copy">
                        <h3 className="nx-h2l" style={{ "--i": "0" }}>{"Ridge & Waterfall Trek"}</h3>
                        {" "}
                        <p className="nx-label" style={{ "--i": "1", color: "var(--nx-on-dark)" }}>Dawn · Near Mullayanagiri</p>
                        {" "}
                        <p className="nx-body-s" style={{ "--i": "2" }}>Dawn trails near Mullayanagiri and the hidden streams that run through the estate.</p>
                      </div>
                    </a>
                  </div>
                  {" "}
                  <div className="nx-exp__tabs" role="tablist" aria-label="04 · Experiences">
                    <button type="button" className="nx-exp__tab" role="tab" id="NxExpTab-chapter_1" aria-controls="NxExp-chapter_1" aria-selected="true">
                      <small>01</small>
                      Estate
                    </button>
                    {" "}
                    <button type="button" className="nx-exp__tab" role="tab" id="NxExpTab-chapter_2" aria-controls="NxExp-chapter_2" aria-selected="false">
                      <small>02</small>
                      Table
                    </button>
                    {" "}
                    <button type="button" className="nx-exp__tab" role="tab" id="NxExpTab-chapter_3" aria-controls="NxExp-chapter_3" aria-selected="false">
                      <small>03</small>
                      Bonfire
                    </button>
                    {" "}
                    <button type="button" className="nx-exp__tab" role="tab" id="NxExpTab-chapter_4" aria-controls="NxExp-chapter_4" aria-selected="false">
                      <small>04</small>
                      Trails
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
