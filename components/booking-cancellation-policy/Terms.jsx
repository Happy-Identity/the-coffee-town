/* Section "terms" (nx-amenities.liquid) */
export default function Terms() {
  return (
    <>
      <div id="shopify-section-template--ct__terms" className="shopify-section">
        <section className="nx nx-pad" id="template--ct__terms">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">Our terms</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Before you "}
                  <em>book.</em>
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
                <h3 className="nx-h3">Instant confirmation</h3>
                <p className="nx-body-s">Send your dates on WhatsApp or the form. We confirm availability the same day and hold your room once the advance is paid.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "1" }}>
                <i></i>
                <h3 className="nx-h3">{"Advance & payment"}</h3>
                <p className="nx-body-s">A 30% advance secures your stay. The balance is settled at check-in by UPI, card or cash.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "2" }}>
                <i></i>
                <h3 className="nx-h3">Free cancellation</h3>
                <p className="nx-body-s">Cancel up to 7 days before arrival for a full refund of the advance, no questions asked.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "3" }}>
                <i></i>
                <h3 className="nx-h3">Changing your dates</h3>
                <p className="nx-body-s">Date changes are free up to 72 hours before arrival, subject to availability. Just message us.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <i></i>
                <h3 className="nx-h3">Late cancellations</h3>
                <p className="nx-body-s">Within 7 days of arrival the advance is retained, or can be converted to a credit for a future stay.</p>
              </div>
              {" "}
              <div data-nx-reveal="" style={{ "--i": "1" }}>
                <i></i>
                <h3 className="nx-h3">{"Check-in & check-out"}</h3>
                <p className="nx-body-s">Check-in from 1 pm, check-out by 11 am. Early arrivals are welcome for a coffee on the balcony.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
