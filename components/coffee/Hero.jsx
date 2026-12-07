import { img, srcset } from '@/lib/images';

/* Section "hero" (nx-page-hero.liquid) */
export default function Hero() {
  return (
    <>
      <div id="shopify-section-template--ct__hero" className="shopify-section">
        <section className="nx nx-page-hero">
          <div className="nx-media " data-nx-parallax="">
            <img src={img("Vector-2_0db6d2a6-f6a1-45d8-a575-d67e015b867b.png", 2400)} alt="" srcSet={srcset("Vector-2_0db6d2a6-f6a1-45d8-a575-d67e015b867b.png", [480])} width="600" height="440" loading="eager" sizes="100vw" />
          </div>
          {" "}
          <div className="nx-wrap nx-page-hero__inner">
            <p className="nx-eyebrow" data-nx-reveal="" style={{ color: "var(--nx-on-dark)" }}>Estate coffee powder · Coming soon</p>
            {" "}
            <h1 className="nx-title" data-nx-reveal="" style={{ "--i": "1" }}>
              {"From the valley "}
              <em>to your cup.</em>
            </h1>
            {" "}
            <blockquote className="ct-coffee-quote" data-nx-reveal="" style={{ "--i": "2" }}>“Made from the best beans, by the best hands.”</blockquote>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "3" }}>Single-origin Chikmagalur coffee, grown at 3,400 ft on our own estate and roasted in small batches. Our online coffee shop is coming soon.</p>
          </div>
        </section>
      </div>
    </>
  );
}
