import { img, srcset } from '@/lib/images';

/* Section "grid" (nx-rooms-grid.liquid) */
export default function Grid() {
  return (
    <>
      <div id="shopify-section-template--ct__grid" className="shopify-section">
        <section className="nx nx-pad" id="all-rooms">
          <div className="nx-wrap">
            <h2 className="nx-h2" style={{ marginBottom: "40px" }} data-nx-reveal="">{"Rooms & group stays"}</h2>
            {" "}
            <div className="nx-tabs" data-nx-filter="" role="group" aria-label="Filter rooms">
              <button type="button" className="nx-tab" data-value="all" aria-pressed="true">All</button>
              {" "}
              <button type="button" className="nx-tab" data-value="Room" aria-pressed="false">Rooms</button>
              <button type="button" className="nx-tab" data-value="Hall" aria-pressed="false">Halls</button>
            </div>
            {" "}
            <div className="nx-grid">
              <a className="nx-card nx-card--blur nx-room-card" href="/pages/rooms/estate-double-room" data-cat="Room" data-cursor-label="View room" data-nx-reveal="" style={{ "--i": "0" }}>
                <div className="nx-media ">
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", 2400)} alt="Estate Double Room" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", [480,720,960,1280,1600])} width="1600" height="747" loading="lazy" sizes="(min-width: 990px) 33vw, 50vw" />
                </div>
                {" "}
                <div className="nx-room-card__meta">
                  <span className="nx-meta">Room · Sleeps 2</span>
                  <span className="nx-body-s">
                    {"From "}
                    <span className="nx-price" style={{ fontSize: "22px", color: "var(--fg)" }}>{" ₹6,800"}</span>
                  </span>
                </div>
                {" "}
                <h3 className="nx-card-title">Estate Double Room</h3>
                {" "}
                <p className="nx-body-s">{"A bright, spotless room with two beds and fresh linen, on the homestay's quiet upper floor."}</p>
              </a>
              {" "}
              <a className="nx-card nx-card--blur nx-room-card" href="/pages/rooms/cosy-couple-room" data-cat="Room" data-cursor-label="View room" data-nx-reveal="" style={{ "--i": "1" }}>
                <div className="nx-media ">
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", 2400)} alt="Cosy Couple Room" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="(min-width: 990px) 33vw, 50vw" />
                </div>
                {" "}
                <div className="nx-room-card__meta">
                  <span className="nx-meta">Room · Sleeps 2</span>
                  <span className="nx-body-s">
                    {"From "}
                    <span className="nx-price" style={{ fontSize: "22px", color: "var(--fg)" }}>{" ₹8,400"}</span>
                  </span>
                </div>
                {" "}
                <h3 className="nx-card-title">Cosy Couple Room</h3>
                {" "}
                <p className="nx-body-s">A quiet room with a comfortable double bed, ideal for couples, close to the balcony and garden.</p>
              </a>
              {" "}
              <a className="nx-card nx-card--blur nx-room-card" href="/pages/rooms/group-hall" data-cat="Hall" data-cursor-label="View room" data-nx-reveal="" style={{ "--i": "2" }}>
                <div className="nx-media ">
                  <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg", 2400)} alt="Group Hall" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg", [480,720,960,1280,1600])} width="1600" height="746" loading="lazy" sizes="(min-width: 990px) 33vw, 50vw" />
                </div>
                {" "}
                <div className="nx-room-card__meta">
                  <span className="nx-meta">Hall · Sleeps 4</span>
                  <span className="nx-body-s">
                    {"From "}
                    <span className="nx-price" style={{ fontSize: "22px", color: "var(--fg)" }}>{" ₹11,500"}</span>
                  </span>
                </div>
                {" "}
                <h3 className="nx-card-title">Group Hall</h3>
                {" "}
                <p className="nx-body-s">A spacious shared hall with comfortable beds in a row, made for families, friends and group trips.</p>
              </a>
            </div>
            {" "}
            <p className="nx-body" data-nx-empty="" hidden>Nothing in this category just now. Try All, or ask us about a room by name.</p>
          </div>
        </section>
      </div>
    </>
  );
}
