import { img, srcset } from '@/lib/images';

/* Section "timeline" (nx-timeline.liquid) */
export default function Timeline() {
  return (
    <>
      <div id="shopify-section-template--ct__timeline" className="shopify-section">
        <section className="nx nx-pad" id="our-story">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">How it began</p>
                {" "}
                <h2 className="nx-h2l" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"From family estate "}
                  <em>to moonlit homestay.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <p className="nx-body-s" data-nx-reveal="">Three chapters of the same hillside: the land, the home we opened, and the evenings that gave it its name.</p>
              </div>
            </div>
            {" "}
            <div className="nx-timeline">
              <article className="nx-era" data-nx-reveal="" style={{ "--i": "0" }}>
                <div className="nx-media ">
                  <img src={img("day-evening-house.jpg")} alt="" width="1360" height="800" loading="lazy" sizes="(min-width: 990px) 25vw, 50vw" />
                </div>
                {" "}
                <p className="nx-numeral">01</p>
                {" "}
                <h3 className="nx-h3" style={{ margin: "0 0 12px" }}>Rooted in the hills at 3,400 ft</h3>
                {" "}
                <p className="nx-body-s">Our family has lived and worked on these misty slopes near Mullayanagiri for four generations, among silver oak, pepper vines and natural mountain springs. We never cleared the forest, so the estate still feels wild and green.</p>
              </article>
              {" "}
              <article className="nx-era" data-nx-reveal="" style={{ "--i": "1" }}>
                <div className="nx-media ">
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="(min-width: 990px) 25vw, 50vw" />
                </div>
                {" "}
                <p className="nx-numeral">02</p>
                {" "}
                <h3 className="nx-h3" style={{ margin: "0 0 12px" }}>Opening our home to travellers</h3>
                {" "}
                <p className="nx-body-s">We opened our two-storey home on the estate so guests could share what we love about the hills: cool air, birdsong, long walks and a slower pace. You are hosted directly by the family, not a front desk.</p>
              </article>
              {" "}
              <article className="nx-era" data-nx-reveal="" style={{ "--i": "2" }}>
                <div className="nx-media ">
                  <img src={img("Vector-2.png", 2400)} alt="" srcSet={srcset("Vector-2.png", [480,720,960,1280])} width="1590" height="1020" loading="lazy" sizes="(min-width: 990px) 25vw, 50vw" />
                </div>
                {" "}
                <p className="nx-numeral">03</p>
                {" "}
                <h3 className="nx-h3" style={{ margin: "0 0 12px" }}>Where evenings run late under moonlight</h3>
                {" "}
                <p className="nx-body-s">Our favourite part of the day has always been after dark: a bonfire crackling, the valley quiet, and a moon bright enough to walk by. That moonlit warmth is the heart of our homestay.</p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
