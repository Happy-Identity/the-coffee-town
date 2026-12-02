import { img, srcset } from '@/lib/images';

/* Section "hero" (nx-page-hero.liquid) */
export default function Hero() {
  return (
    <>
      <div id="shopify-section-template--ct__hero" className="shopify-section">
        <section className="nx nx-page-hero">
          <div className="nx-media " data-nx-parallax="">
            <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", [480,720,960,1280])} width="1280" height="597" loading="eager" sizes="100vw" />
          </div>
          {" "}
          <div className="nx-wrap nx-page-hero__inner">
            <p className="nx-eyebrow" data-nx-reveal="" style={{ color: "var(--nx-on-dark)" }}>Chikmagalur coffee estate photos</p>
            {" "}
            <h1 className="nx-title" data-nx-reveal="" style={{ "--i": "1" }}>
              {"The estate, "}
              <em>in every light.</em>
            </h1>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>Mist over the Arabica at dawn, ripe cherries at harvest, the Malnad table at breakfast and lantern-lit paths after dark: a look around before you arrive.</p>
          </div>
        </section>
      </div>
    </>
  );
}
