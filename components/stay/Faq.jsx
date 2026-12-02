/* Section "faq" (nx-faq.liquid) */
export default function Faq() {
  return (
    <>
      <div id="shopify-section-template--ct__faq" className="shopify-section">
        <section className="nx nx-pad" id="faq">
          <div className="nx-wrap nx-faq-layout">
            <div className="nx-head__title" style={{ alignContent: "start" }}>
              <p className="nx-eyebrow" data-nx-reveal="">Before you arrive</p>
              {" "}
              <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                {"Good to "}
                <em>know.</em>
              </h2>
              {" "}
              <p className="nx-body-s" data-nx-reveal="" style={{ "--i": "2" }}>Anything we have missed, write to us and we will reply within one working day.</p>
              <a className="nx-arrowlink" href="/pages/contact">
                <span>Contact us</span>
              </a>
            </div>
            {" "}
            <div className="nx-faq">
              <details open>
                <summary>What are the check-in and check-out times?</summary>
                <p className="nx-body">Check-in is from 1 pm and check-out is by 11 am. Early arrivals are welcome for a coffee on the balcony.</p>
              </details>
              {" "}
              <details>
                <summary>Is The Coffee Town pet-friendly?</summary>
                <p className="nx-body">Yes, pets are welcome. Just let us know when you book.</p>
              </details>
              {" "}
              <details>
                <summary>How do I book and pay?</summary>
                <p className="nx-body">Send your dates on WhatsApp or through the contact form. We confirm availability the same day, and a 30% advance secures your stay. The balance is settled at check-in by UPI, card or cash.</p>
              </details>
              {" "}
              <details>
                <summary>What is your cancellation policy?</summary>
                <p className="nx-body">Cancel up to 7 days before arrival for a full refund of the advance. Date changes are free up to 72 hours before arrival, subject to availability.</p>
              </details>
              {" "}
              <details>
                <summary>Which is the nearest airport?</summary>
                <p className="nx-body">Mangaluru and Bengaluru airports are about a 4.5-hour drive. Share your pin and we will guide you the last stretch.</p>
              </details>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
