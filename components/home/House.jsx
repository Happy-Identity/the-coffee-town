import { img, srcset } from '@/lib/images';

/* Section "house" (nx-intro.liquid) */
export default function House() {
  return (
    <>
      <div id="shopify-section-template--ct__house" className="shopify-section">
        <section className="nx nx-pad" id="our-heritage">
          <div className="nx-wrap">
            <div className="nx-story">
              <div className="nx-story__text">
                <p className="nx-eyebrow" data-nx-reveal="">01 · Our heritage</p>
                {" "}
                <h2 className="nx-display" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Four generations. "}
                  <em>One hillside. Every cup.</em>
                </h2>
                {" "}
                <div className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>
                  <p>Our family has tended this slope near Mullayanagiri for four generations. We never cleared the forest: the Arabica still grows in deep shade under silver oak and pepper vines, fed by mountain springs.</p>
                  <p>The same hands that pick, dry and roast the coffee also host you. No front desk and no middlemen, just the family, the estate and a cup grown a few steps from your door.</p>
                </div>
                {" "}
                <a className="nx-arrowlink" href="/pages/our-story" data-nx-reveal="" style={{ "--i": "3" }}>
                  <span>Read our full story</span>
                </a>
              </div>
              {" "}
              <figure style={{ margin: "0" }}>
                <div className="nx-media nx-story__img" data-nx-image="">
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM_79471186-1dc1-4ff7-9d7e-ca76ad5fd9ce.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.07_PM_79471186-1dc1-4ff7-9d7e-ca76ad5fd9ce.jpg", [480])} width="597" height="1280" loading="lazy" sizes="(min-width: 990px) 420px, 100vw" />
                </div>
                {" "}
                <figcaption className="nx-meta nx-caption" data-nx-reveal="">The estate road above the Arabica blocks</figcaption>
              </figure>
            </div>
            {" "}
            <div className="nx-facts">
              <div className="nx-fact" data-nx-reveal="" style={{ "--i": "0" }}>
                <p className="nx-numeral" data-nx-count="4">4</p>
                {" "}
                <p className="nx-label">Generations on the estate</p>
                {" "}
                <p className="nx-body-s">A family coffee estate, hosted directly by the family. No middlemen, no front desk.</p>
              </div>
              {" "}
              <div className="nx-fact" data-nx-reveal="" style={{ "--i": "1" }}>
                <p className="nx-numeral">3,400</p>
                {" "}
                <p className="nx-label">Feet above sea level</p>
                {" "}
                <p className="nx-body-s">Cool mountain mist on the slopes near Mullayanagiri slows the bean and builds sweetness.</p>
              </div>
              {" "}
              <div className="nx-fact" data-nx-reveal="" style={{ "--i": "2" }}>
                <p className="nx-numeral">0</p>
                {" "}
                <p className="nx-label">Commission when you book direct</p>
                {" "}
                <p className="nx-body-s">Message us with your dates and book straight with the estate.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
