import { img, srcset } from '@/lib/images';

/* Section "rooms" (nx-rooms.liquid) */
export default function Rooms() {
  return (
    <>
      <div id="shopify-section-template--ct__rooms" className="shopify-section">
        <section className="nx nx-rooms" id="stay">
          <div className="nx-rooms__runway">
            <div className="nx-rooms__stage">
              <div className="nx-rooms__row">
                <div className="nx-rooms__intro">
                  <p className="nx-eyebrow" data-nx-reveal="">02 · Stay</p>
                  {" "}
                  <h2 className="nx-h2l" data-nx-reveal="" style={{ "--i": "1" }}>
                    {"Stay inside "}
                    <em>the estate.</em>
                  </h2>
                  {" "}
                  <div className="nx-body" data-nx-reveal="" style={{ "--i": "2" }}>
                    <p>Clean, cosy rooms in our two-storey homestay on the estate: double rooms for couples and friends, and a spacious hall for groups, all opening onto a long balcony and a garden sit-out.</p>
                  </div>
                  {" "}
                  <a className="nx-arrowlink" href="/pages/stay" data-nx-reveal="" style={{ "--i": "3" }}>
                    <span>View all stays</span>
                  </a>
                </div>
                {" "}
                <div className="nx-rooms__viewport" data-nx-native-scroll="">
                  <div className="nx-rooms__track">
                    <a className="nx-card nx-room" href="/pages/rooms/estate-double-room" data-cursor-label="View room" data-nx-reveal="" style={{ "--i": "0" }}>
                      <div className="nx-media nx-scrim">
                        <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", 2400)} alt="Estate Double Room" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM.jpg", [480,720,960,1280,1600])} width="1600" height="747" loading="lazy" sizes="340px" />
                      </div>
                      {" "}
                      <div className="nx-room__body">
                        <h3 className="nx-card-title">Estate Double Room</h3>
                        {" "}
                        <p className="nx-room__price">
                          {"From "}
                          <span className="nx-price">{" ₹6,800"}</span>
                          {" / night"}
                        </p>
                      </div>
                    </a>
                    {" "}
                    <a className="nx-card nx-room" href="/pages/rooms/cosy-couple-room" data-cursor-label="View room" data-nx-reveal="" style={{ "--i": "1" }}>
                      <div className="nx-media nx-scrim">
                        <img src={img("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", 2400)} alt="Cosy Couple Room" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.08_PM.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="340px" />
                      </div>
                      {" "}
                      <div className="nx-room__body">
                        <h3 className="nx-card-title">Cosy Couple Room</h3>
                        {" "}
                        <p className="nx-room__price">
                          {"From "}
                          <span className="nx-price">{" ₹8,400"}</span>
                          {" / night"}
                        </p>
                      </div>
                    </a>
                    {" "}
                    <a className="nx-card nx-room" href="/pages/rooms/group-hall" data-cursor-label="View room" data-nx-reveal="" style={{ "--i": "2" }}>
                      <div className="nx-media nx-scrim">
                        <img src={img("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg", 2400)} alt="Group Hall" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.07_PM.jpg", [480,720,960,1280,1600])} width="1600" height="746" loading="lazy" sizes="340px" />
                      </div>
                      {" "}
                      <div className="nx-room__body">
                        <h3 className="nx-card-title">Group Hall</h3>
                        {" "}
                        <p className="nx-room__price">
                          {"From "}
                          <span className="nx-price">{" ₹11,500"}</span>
                          {" / night"}
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              {" "}
              <div className="nx-progress">
                <div className="nx-progress__rail">
                  <i></i>
                </div>
                <span className="nx-meta">Scroll to walk through</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
