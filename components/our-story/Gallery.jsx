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
              <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM_79471186-1dc1-4ff7-9d7e-ca76ad5fd9ce.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.07_PM_79471186-1dc1-4ff7-9d7e-ca76ad5fd9ce.jpg", [480])} width="597" height="1280" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("Vector-4.png", 2400)} alt="" srcSet={srcset("Vector-4.png", [480,720,960])} width="1200" height="720" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg")} alt="" width="1600" height="746" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
            {" "}
            <div className="nx-media " data-nx-image="">
              <img src={img("Vector-2.png", 2400)} alt="" srcSet={srcset("Vector-2.png", [480,720,960,1280])} width="1590" height="1020" loading="lazy" sizes="(min-width: 990px) 60vw, 100vw" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
