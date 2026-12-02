/* Section "steps" (nx-amenities.liquid) */
export default function Steps() {
  return (
    <>
      <div id="shopify-section-template--ct__steps" className="shopify-section">
        <section className="nx nx-pad nx--light" id="template--ct__steps">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">How booking works</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Three simple steps, "}
                  <em>no middleman.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <p className="nx-body-s" data-nx-reveal="">The estate is yours to enjoy from check-in to check-out.</p>
              </div>
            </div>
            {" "}
            <div className="nx-amen nx-amen--3">
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <i></i>
                <h3 className="nx-h3">1. Send your dates</h3>
                <p className="nx-body-s">Use the form or WhatsApp with your check-in, check-out and number of guests.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "1" }}>
                <i></i>
                <h3 className="nx-h3">2. We confirm the same day</h3>
                <p className="nx-body-s">We check availability and reply with the best rooms for your group.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "2" }}>
                <i></i>
                <h3 className="nx-h3">3. Secure it with 30%</h3>
                <p className="nx-body-s">A 30% advance holds your stay. Pay the balance at check-in by UPI, card or cash.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
