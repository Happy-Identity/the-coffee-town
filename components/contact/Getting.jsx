/* Section "getting" (nx-amenities.liquid) */
export default function Getting() {
  return (
    <>
      <div id="shopify-section-template--ct__getting" className="shopify-section">
        <section className="nx nx-pad" id="getting-here">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">Getting here</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Into the hills, "}
                  <em>the last stretch with us.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <p className="nx-body-s" data-nx-reveal="">By road from Bengaluru, or fly into Mangaluru or Bengaluru.</p>
              </div>
            </div>
            {" "}
            <div className="nx-amen nx-amen--3">
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <i></i>
                <h3 className="nx-h3">By road</h3>
                <p className="nx-body-s">About 5 hours from Bengaluru. Pets are welcome, so bring the dog.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "1" }}>
                <i></i>
                <h3 className="nx-h3">By air</h3>
                <p className="nx-body-s">Mangaluru and Bengaluru airports are about a 4.5-hour drive.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "2" }}>
                <i></i>
                <h3 className="nx-h3">The last stretch</h3>
                <p className="nx-body-s">Share your pin before you set off and we will guide you to the estate gate.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
