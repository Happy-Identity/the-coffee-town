/* Section "promise" (nx-amenities.liquid) */
export default function Promise() {
  return (
    <>
      <div id="shopify-section-template--ct__promise" className="shopify-section">
        <section className="nx nx-pad" id="template--ct__promise">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">What you will find here</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Enjoy nature. "}
                  <em>Enjoy peace.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <p className="nx-body-s" data-nx-reveal="">Four things every guest tells us they came for, and why they come back.</p>
              </div>
            </div>
            {" "}
            <div className="nx-amen">
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <i></i>
                <h3 className="nx-h3">Estate views</h3>
                <p className="nx-body-s">Wake up to green hills, mist in the valley and plantation views from the balcony.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "1" }}>
                <i></i>
                <h3 className="nx-h3">A cozy stay</h3>
                <p className="nx-body-s">Warm, simple, spotless rooms with everything you need and nothing you don’t.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "2" }}>
                <i></i>
                <h3 className="nx-h3">{"Nature & adventure"}</h3>
                <p className="nx-body-s">Plantation walks, ridge and waterfall treks, night walks and stargazing on the lawn.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "3" }}>
                <i></i>
                <h3 className="nx-h3">{"Fresh air & peace"}</h3>
                <p className="nx-body-s">No city noise and almost no light pollution, just the hills, the birds and the moon.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
