import { img, srcset } from '@/lib/images';

/* Section "hero" (nx-page-hero.liquid) */
export default function Hero() {
  return (
    <>
      <div id="shopify-section-template--ct__hero" className="shopify-section">
        <section className="nx nx-page-hero">
          <div className="nx-media " data-nx-parallax="">
            <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", [480,720,960,1280,1600])} width="1600" height="747" loading="eager" sizes="100vw" />
          </div>
          {" "}
          <div className="nx-wrap nx-page-hero__inner">
            <p className="nx-eyebrow" data-nx-reveal="" style={{ color: "var(--nx-on-dark)" }}>Book direct · No commission · No middleman</p>
            {" "}
            <h1 className="nx-title" data-nx-reveal="" style={{ "--i": "1" }}>
              {"Stay inside "}
              <em>the estate.</em>
            </h1>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>Clean, cosy rooms in our two-storey homestay on a working coffee estate near Chikmagalur. Message us with your dates to check availability.</p>
          </div>
        </section>
      </div>
    </>
  );
}
