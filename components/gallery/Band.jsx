/* Section "band" (nx-cta-band.liquid) */
export default function Band() {
  return (
    <>
      <div id="shopify-section-template--ct__band" className="shopify-section">
        <section className="nx nx-pad" id="template--ct__band" style={{ borderTop: "1px solid var(--line)" }}>
          <div className="nx-wrap nx-band-cta">
            <p className="nx-eyebrow" data-nx-reveal="">Book direct</p>
            {" "}
            <h2 className="nx-display" data-nx-reveal="" style={{ "--i": "1" }}>
              {"Ready to step "}
              <em>inside the frame?</em>
            </h2>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>Book your room direct, with no commission, and see the estate for yourself.</p>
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
