/* Section "band" (nx-cta-band.liquid) */
export default function Band() {
  return (
    <>
      <div id="shopify-section-template--ct__band" className="shopify-section">
        <section className="nx nx-pad" id="template--ct__band" style={{ borderTop: "1px solid var(--line)" }}>
          <div className="nx-wrap nx-band-cta">
            <p className="nx-eyebrow" data-nx-reveal="">Be the first to know</p>
            {" "}
            <h2 className="nx-display" data-nx-reveal="" style={{ "--i": "1" }}>
              {"Taste it first "}
              <em>at the estate.</em>
            </h2>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>Write to us and we will let you know when the coffee shop opens. Until then, every stay starts with a fresh cup.</p>
            {" "}
            <div className="nx-band-cta__actions" data-nx-reveal="" style={{ "--i": "3" }}>
              <a className="nx-btn" href="/pages/coffee#estate-coffee">Get notified</a>
              <a className="nx-btn nx-btn--ghost" href="/pages/stay">Book a stay</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
