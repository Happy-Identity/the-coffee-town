/* Section "hero" (nx-page-hero.liquid) */
export default function Hero() {
  return (
    <>
      <div id="shopify-section-template--ct__hero" className="shopify-section">
        <section className="nx nx-page-hero nx-page-hero--plain">
          <div className="nx-wrap nx-page-hero__inner">
            <p className="nx-eyebrow" data-nx-reveal="" style={{ color: "var(--nx-on-dark)" }}>{"Booking & cancellation"}</p>
            {" "}
            <h1 className="nx-title" data-nx-reveal="" style={{ "--i": "1" }}>
              {"Simple, fair "}
              <em>booking terms.</em>
            </h1>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>Everything you need to know before you book — and an easy way to change or cancel.</p>
          </div>
        </section>
      </div>
    </>
  );
}
