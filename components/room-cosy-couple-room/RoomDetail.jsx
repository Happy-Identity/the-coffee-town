import { img, srcset } from '@/lib/images';

/* Section "main" (nx-room-detail.liquid) */
export default function RoomDetail() {
  return (
    <>
      <div id="shopify-section-template--ct__main" className="shopify-section">
        <section className="nx nx-detail-hero">
          <div className="nx-media " data-nx-parallax="">
            <img src={img("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", 2400)} alt="Cosy Couple Room" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", [480,720,960,1280])} width="1280" height="597" loading="eager" sizes="100vw" />
          </div>
          {" "}
          <div className="nx-wrap nx-detail-hero__inner">
            <p className="nx-eyebrow" style={{ color: "var(--nx-on-dark)" }} data-nx-reveal="">{"Room · Garden & estate view"}</p>
            {" "}
            <h1 className="nx-title" data-nx-reveal="" style={{ "--i": "1" }}>Cosy Couple Room</h1>
            {" "}
            <p className="nx-body-l" style={{ maxWidth: "640px", color: "rgba(242,237,228,.86)", "--i": "2" }} data-nx-reveal="">A quiet room with a comfortable double bed, ideal for couples, close to the balcony and garden.</p>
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
                <span className="nx-serif">Double bed</span>
              </div>
              {" "}
              <div>
                <span className="nx-meta">View</span>
                <span className="nx-serif">{"Garden & estate"}</span>
              </div>
            </div>
            {" "}
            <div className="nx-detail" style={{ marginTop: "96px" }}>
              <div>
                <p className="nx-eyebrow" style={{ marginBottom: "28px" }}>In the room</p>
                {" "}
                <div className="nx-rte" data-nx-reveal="">
                  <p>A quiet room with a comfortable double bed and fresh linen, ideal for couples who want slow mornings and misty views from the balcony.</p>
                  <p>Includes breakfast, bonfire evenings and a coffee tasting.</p>
                </div>
                {" "}
                <div className="nx-rte" style={{ marginTop: "56px" }} data-nx-reveal="">
                  <ul>
                    <li>Double bed (sleeps 2)</li>
                    <li>Attached bathroom</li>
                    <li>{"Balcony & garden sit-out"}</li>
                    <li>Bonfire evenings</li>
                    <li>Coffee tasting</li>
                    <li>Wi-Fi</li>
                  </ul>
                </div>
              </div>
              {" "}
              <aside className="nx-aside">
                <p className="nx-meta">From</p>
                {" "}
                <p>
                  <span className="nx-price" style={{ fontSize: "44px" }}>{" ₹8,400"}</span>
                  {" "}
                  <span className="nx-body-s">/ night</span>
                </p>
                {" "}
                <p className="nx-body-s">Breakfast included. A 30% advance secures your stay; free cancellation up to 7 days before arrival.</p>
                {" "}
                <a className="nx-btn" href="/pages/contact?via=whatsapp&room=Cosy+Couple+Room">Check availability</a>
                {" "}
                <a className="nx-arrowlink" href="/pages/contact?room=Cosy+Couple+Room">
                  <span>Ask about this room</span>
                </a>
              </aside>
            </div>
            {" "}
            <div className="nx-gallery3" style={{ marginTop: "120px" }}>
              <div className="nx-media " data-nx-image="">
                <img src={img("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="(min-width: 990px) 33vw, 100vw" />
              </div>
              {" "}
              <div className="nx-media " data-nx-image="">
                <img src={img("WhatsApp_Image_2026-11-28_at_10.41.05_PM.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.05_PM.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="(min-width: 990px) 33vw, 100vw" />
              </div>
              {" "}
              <div className="nx-media " data-nx-image="">
                <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM_79471186-1dc1-4ff7-9d7e-ca76ad5fd9ce.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.07_PM_79471186-1dc1-4ff7-9d7e-ca76ad5fd9ce.jpg", [480])} width="597" height="1280" loading="lazy" sizes="(min-width: 990px) 33vw, 100vw" />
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
              <a className="nx-card nx-card--blur nx-room-card" href="/pages/rooms/estate-double-room" data-cursor-label="View room">
                <div className="nx-media ">
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", 2400)} alt="Estate Double Room" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", [480,720,960,1280,1600])} width="1600" height="747" loading="lazy" sizes="33vw" />
                </div>
                {" "}
                <div className="nx-room-card__meta">
                  <span className="nx-meta">Room · Sleeps 2</span>
                  <span className="nx-body-s">From ₹6,800</span>
                </div>
                {" "}
                <h3 className="nx-card-title">Estate Double Room</h3>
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
