/* Section "hosts" (nx-amenities.liquid) */
export default function Hosts() {
  return (
    <>
      <div id="shopify-section-template--ct__hosts" className="shopify-section">
        <section className="nx nx-pad nx--light" id="template--ct__hosts">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">Meet the hosts</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Hosted by "}
                  <em>the family.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <p className="nx-body-s" data-nx-reveal="">No middlemen and no impersonal front desk. You will meet the people who live here.</p>
              </div>
            </div>
            {" "}
            <div className="nx-amen nx-amen--3">
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <i></i>
                <h3 className="nx-h3">Your estate host</h3>
                <p className="nx-body-s">Welcomes you, shows you around the estate and leads the morning plantation walk.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "1" }}>
                <i></i>
                <h3 className="nx-h3">{"Homestay & kitchen host"}</h3>
                <p className="nx-body-s">Looks after your stay and cooks traditional Malnad food from family recipes.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "2" }}>
                <i></i>
                <h3 className="nx-h3">{"Trails & evenings lead"}</h3>
                <p className="nx-body-s">Takes you on ridge treks and moonlit night walks, and lights the bonfire after dusk.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
