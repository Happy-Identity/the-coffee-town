/* Section "band" (nx-cta-band.liquid) */
export default function Band() {
  return (
    <>
      <div id="shopify-section-template--ct__band" className="shopify-section">
        <section className="nx nx-pad" id="template--ct__band" style={{ borderTop: "1px solid var(--line)" }}>
          <div className="nx-wrap nx-band-cta">
            <p className="nx-eyebrow" data-nx-reveal="">Visit us</p>
            {" "}
            <h2 className="nx-display" data-nx-reveal="" style={{ "--i": "1" }}>
              {"Come and stay "}
              <em>in the hills.</em>
            </h2>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>Book directly with the family, with no commission and free cancellation up to 7 days before arrival.</p>
            {" "}
            <div className="nx-band-cta__actions" data-nx-reveal="" style={{ "--i": "3" }}>
              <a className="nx-btn" href="/pages/contact?via=whatsapp">Check availability</a>
              <a className="nx-btn nx-btn--ghost" href="/pages/stay">See the stays</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
