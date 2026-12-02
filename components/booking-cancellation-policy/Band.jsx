/* Section "band" (nx-cta-band.liquid) */
export default function Band() {
  return (
    <>
      <div id="shopify-section-template--ct__band" className="shopify-section">
        <section className="nx nx-pad" id="template--ct__band" style={{ borderTop: "1px solid var(--line)" }}>
          <div className="nx-wrap nx-band-cta">
            <p className="nx-eyebrow" data-nx-reveal="">Change or cancel a stay</p>
            {" "}
            <h2 className="nx-display" data-nx-reveal="" style={{ "--i": "1" }}>
              {"Request a change "}
              <em>or cancellation.</em>
            </h2>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>Share your booking details and we will confirm your request by email or WhatsApp within one working day. No middleman — your request goes straight to the estate team.</p>
            {" "}
            <div className="nx-band-cta__actions" data-nx-reveal="" style={{ "--i": "3" }}>
              <a className="nx-btn" href="/pages/contact">Send a request</a>
              <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the stays</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
