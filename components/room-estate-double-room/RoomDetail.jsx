import { img, srcset } from '@/lib/images';

/* Section "main" (nx-room-detail.liquid) */
export default function RoomDetail() {
  return (
    <>
      <div id="shopify-section-template--ct__main" className="shopify-section">
        <section className="nx nx-detail-hero">
          <div className="nx-media " data-nx-parallax="">
            <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", 2400)} alt="Estate Double Room" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", [480,720,960,1280,1600])} width="1600" height="747" loading="eager" sizes="100vw" />
          </div>
          {" "}
          <div className="nx-wrap nx-detail-hero__inner">
            <p className="nx-eyebrow" style={{ color: "var(--nx-on-dark)" }} data-nx-reveal="">Room · Coffee estate view</p>
            {" "}
            <h1 className="nx-title" data-nx-reveal="" style={{ "--i": "1" }}>Estate Double Room</h1>
            {" "}
            <p className="nx-body-l" style={{ maxWidth: "640px", color: "rgba(242,237,228,.86)", "--i": "2" }} data-nx-reveal="">{"A bright, spotless room with two beds and fresh linen, on the homestay's quiet upper floor."}</p>
          </div>
        </section>
        {" "}
        <section className="nx nx-pad">
          <div className="nx-wrap">
            <div className="nx-specs" data-nx-reveal="">
              <div>
                <span className="nx-meta">Sleeps</span>
                <span className="nx-serif">2 guests</span>
              </div>
              {" "}
              <div>
                <span className="nx-meta">Bed</span>
                <span className="nx-serif">Two beds</span>
              </div>
              {" "}
              <div>
                <span className="nx-meta">View</span>
                <span className="nx-serif">Coffee estate</span>
              </div>
            </div>
            {" "}
            <div className="nx-detail" style={{ marginTop: "96px" }}>
              <div>
                <p className="nx-eyebrow" style={{ marginBottom: "28px" }}>In the room</p>
                {" "}
                <div className="nx-rte" data-nx-reveal="">
                  <p>A bright, spotless room with two beds and fresh linen, steps from the long balcony that looks over the coffee estate.</p>
                  <p>Includes estate breakfast, plantation walk and Wi-Fi.</p>
                </div>
                {" "}
                <div className="nx-rte" style={{ marginTop: "56px" }} data-nx-reveal="">
                  <ul>
                    <li>Two beds (sleeps 2)</li>
                    <li>Attached bathroom</li>
                    <li>{"Balcony & garden sit-out"}</li>
                    <li>Estate breakfast included</li>
                    <li>Wi-Fi</li>
                    <li>Filter coffee</li>
                  </ul>
                </div>
              </div>
              {" "}
              <aside className="nx-aside">
                <p className="nx-meta">From</p>
                {" "}
                <p>
                  <span className="nx-price" style={{ fontSize: "44px" }}>{" ₹6,800"}</span>
                  {" "}
                  <span className="nx-body-s">/ night</span>
                </p>
                {" "}
                <p className="nx-body-s">Breakfast included. A 30% advance secures your stay; free cancellation up to 7 days before arrival.</p>
                {" "}
                <a className="nx-btn" href="/pages/contact?via=whatsapp&room=Estate+Double+Room">Check availability</a>
                {" "}
                <a className="nx-arrowlink" href="/pages/contact?room=Estate+Double+Room">
                  <span>Ask about this room</span>
                </a>
              </aside>
            </div>
            {" "}
            <div className="nx-gallery3" style={{ marginTop: "120px" }}>
              <div className="nx-media " data-nx-image="">
                <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", [480,720,960,1280,1600])} width="1600" height="747" loading="lazy" sizes="(min-width: 990px) 33vw, 100vw" />
              </div>
              {" "}
              <div className="nx-media " data-nx-image="">
                <img src={img("WhatsApp_Image_2026-11-28_at_10.41.05_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.05_PM.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="(min-width: 990px) 33vw, 100vw" />
              </div>
              {" "}
              <div className="nx-media " data-nx-image="">
                <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="(min-width: 990px) 33vw, 100vw" />
              </div>
            </div>
          </div>
        </section>
        {" "}
        <section className="nx nx--light nx-pad">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow">Stay</p>
                <h2 className="nx-h2">
                  {"You may "}
                  <em>also like.</em>
                </h2>
              </div>
              <div className="nx-head__aside">
                <a className="nx-arrowlink" href="/pages/stay">
                  <span>All rooms</span>
                </a>
              </div>
            </div>
            {" "}
            <div className="nx-grid">
              <a className="nx-card nx-card--blur nx-room-card" href="/pages/rooms/cosy-couple-room" data-cursor-label="View room">
                <div className="nx-media ">
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", 2400)} alt="Cosy Couple Room" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="33vw" />
                </div>
                {" "}
                <div className="nx-room-card__meta">
                  <span className="nx-meta">Room · Sleeps 2</span>
                  <span className="nx-body-s">From ₹8,400</span>
                </div>
                {" "}
                <h3 className="nx-card-title">Cosy Couple Room</h3>
              </a>
              {" "}
              <a className="nx-card nx-card--blur nx-room-card" href="/pages/rooms/group-hall" data-cursor-label="View room">
                <div className="nx-media ">
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg", 2400)} alt="Group Hall" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg", [480,720,960,1280,1600])} width="1600" height="746" loading="lazy" sizes="33vw" />
                </div>
                {" "}
                <div className="nx-room-card__meta">
                  <span className="nx-meta">Hall · Sleeps 4</span>
                  <span className="nx-body-s">From ₹11,500</span>
                </div>
                {" "}
                <h3 className="nx-card-title">Group Hall</h3>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
