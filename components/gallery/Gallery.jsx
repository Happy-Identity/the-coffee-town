import { img, srcset } from '@/lib/images';

/* Section "gallery" (nx-gallery.liquid) */
export default function Gallery() {
  return (
    <>
      <div id="shopify-section-template--ct__gallery" className="shopify-section">
        <section className="nx nx-pad-s" id="template--ct__gallery">
          <div className="nx-wrap nx-gallery">
            <div className="nx-media " data-nx-image="">
              <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", [480,720,960,1280,1600])} width="1600" height="747" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM_79471186-1dc1-4ff7-9d7e-ca76ad5fd9ce.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.07_PM_79471186-1dc1-4ff7-9d7e-ca76ad5fd9ce.jpg", [480])} width="597" height="1280" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg", [480,720,960,1280,1600])} width="1600" height="746" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("day-night-moon.jpg")} alt="" width="690" height="920" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("day-evening-house.jpg")} alt="" width="1360" height="800" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("Vector-3.png", 2400)} alt="" srcSet={srcset("Vector-3.png", [480,720,960])} width="1200" height="720" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("Vector-5.png", 2400)} alt="" srcSet={srcset("Vector-5.png", [480,720,960])} width="1200" height="720" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("Vector-2_53a8d242-30d8-4789-98b5-6e2995cc30d2.png", 2400)} alt="" srcSet={srcset("Vector-2_53a8d242-30d8-4789-98b5-6e2995cc30d2.png", [480])} width="600" height="440" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
