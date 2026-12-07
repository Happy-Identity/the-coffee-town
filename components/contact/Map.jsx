import { img, srcset } from '@/lib/images';

/* Section "map" (nx-map-band.liquid) */
export default function Map() {
  return (
    <>
      <div id="shopify-section-template--ct__map" className="shopify-section">
        <section className="nx nx-band" id="map" style={{ height: "clamp(420px, 50vw, 620px)" }}>
          <div className="nx-media " data-nx-parallax="">
            <img src={img("estate-stay-house.jpg")} alt="" width="1640" height="1080" loading="lazy" sizes="100vw" />
          </div>
          {" "}
          <div className="nx-wrap nx-band__content nx-map-band__content">
            <div style={{ display: "grid", gap: "14px" }}>
              <h2 className="nx-h2l" data-nx-reveal="">The Coffee Town, Chikmagalur</h2>
              <p className="nx-meta" style={{ color: "rgba(242,237,228,.8)" }}>Mylimane Road · Joladalu · Chikmagalur</p>
            </div>
            {" "}
            <a className="nx-btn nx-map-band__btn" href="https://www.google.com/maps?q=13.3215848,75.6986742" target="_blank" rel="noopener" data-no-transition="">Open in Maps</a>
          </div>
        </section>
      </div>
    </>
  );
}
