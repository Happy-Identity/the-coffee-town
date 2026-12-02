/* Section "faq" (nx-faq.liquid) */
export default function Faq() {
  return (
    <>
      <div id="shopify-section-template--ct__faq" className="shopify-section">
        <section className="nx nx-pad" id="faq">
          <div className="nx-wrap nx-faq-layout">
            <div className="nx-head__title" style={{ alignContent: "start" }}>
              <p className="nx-eyebrow" data-nx-reveal="">Questions</p>
              {" "}
              <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                {"Before you "}
                <em>write.</em>
              </h2>
            </div>
            {" "}
            <div className="nx-faq">
              <details open>
                <summary>How quickly will you reply?</summary>
                <p className="nx-body">Within one working day by email or WhatsApp. WhatsApp is usually answered within a few hours, 8 am – 9 pm.</p>
              </details>
              {" "}
              <details>
                <summary>Can we bring our pet?</summary>
                <p className="nx-body">Yes. Pets are welcome at the homestay. Just let us know when you book.</p>
              </details>
              {" "}
              <details>
                <summary>Can we arrive early?</summary>
                <p className="nx-body">Check-in is from 1 pm, but early arrivals are always welcome for a coffee on the balcony while the room is readied.</p>
              </details>
              {" "}
              <details>
                <summary>Can I order your coffee online?</summary>
                <p className="nx-body">Our online coffee shop is coming soon. Write to us and we will let you know when it opens.</p>
              </details>
              {" "}
              <details>
                <summary>Do you take group bookings?</summary>
                <p className="nx-body">Yes. Tell us your group size and dates and we will suggest the best mix of rooms, or our group hall.</p>
              </details>
              {" "}
              <details>
                <summary>Can I change my booking?</summary>
                <p className="nx-body">Date changes are free up to 72 hours before arrival, subject to availability. Just message us.</p>
              </details>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
