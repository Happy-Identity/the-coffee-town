import { img, srcset } from '@/lib/images';

/* Section "stay" (nx-split.liquid) */
export default function Stay() {
  return (
    <>
      <div id="shopify-section-template--ct__stay" className="shopify-section">
        <section className="nx nx-pad" id="estate-coffee">
          <div className="nx-wrap nx-split">
            <div>
              <div className="nx-media " data-nx-image="">
                <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", [480,720,960,1280,1600])} width="1600" height="747" loading="lazy" sizes="(min-width: 990px) 50vw, 100vw" />
              </div>
            </div>
            {" "}
            <div className="nx-split__text">
              <p className="nx-eyebrow" data-nx-reveal="">Stay with us</p>
              {" "}
              <h2 className="nx-h2l" data-nx-reveal="" style={{ "--i": "1" }}>
                {"Rooms "}
                <em>inside the estate.</em>
              </h2>
              {" "}
              <div className="nx-body" data-nx-reveal="" style={{ "--i": "2" }}>
                <p>Cosy double rooms and a spacious hall for groups, in our two-storey homestay with a long balcony over the garden. Pets are welcome, breakfast is included, and you book directly with the family.</p>
              </div>
              {" "}
              <a className="nx-pill" href="/pages/stay">
                <span className="nx-pill__label">See the stays</span>
                <span className="nx-pill__icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
                    <path d="M2 8h12M9 3.5 13.5 8 9 12.5"></path>
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
