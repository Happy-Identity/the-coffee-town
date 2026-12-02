/* Section "moments" (nx-amenities.liquid) */
export default function Moments() {
  return (
    <>
      <div id="shopify-section-template--ct__moments" className="shopify-section">
        <section className="nx nx-pad nx--light" id="template--ct__moments">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">Through the day</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"What you will "}
                  <em>want to photograph.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <p className="nx-body-s" data-nx-reveal="">Bring a camera, or just stay a little longer.</p>
              </div>
            </div>
            {" "}
            <div className="nx-amen">
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <i></i>
                <h3 className="nx-h3">Misty mornings</h3>
                <p className="nx-body-s">Cloud drifting through the silver oak canopy as the estate wakes up.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "1" }}>
                <i></i>
                <h3 className="nx-h3">Harvest season</h3>
                <p className="nx-body-s">In winter, ripe red cherries are hand-picked and spread to dry on the patios.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "2" }}>
                <i></i>
                <h3 className="nx-h3">The Malnad table</h3>
                <p className="nx-body-s">Family recipes and brass filter coffee, served the traditional way.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "3" }}>
                <i></i>
                <h3 className="nx-h3">After dark</h3>
                <p className="nx-body-s">Bonfires, lantern-lit paths and a sky with almost no light pollution.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
