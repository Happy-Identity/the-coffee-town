/* Section "hero" (nx-page-hero.liquid) */
export default function Hero() {
  return (
    <>
      <div id="shopify-section-template--ct__hero" className="shopify-section">
        <section className="nx nx-page-hero nx-page-hero--plain">
          <div className="nx-wrap nx-page-hero__inner">
            <p className="nx-eyebrow" data-nx-reveal="" style={{ color: "var(--nx-on-dark)" }}>Contact the estate</p>
            {" "}
            <h1 className="nx-title" data-nx-reveal="" style={{ "--i": "1" }}>
              {"Plan your stay "}
              <em>with the family.</em>
            </h1>
            {" "}
            <p className="nx-body-l" data-nx-reveal="" style={{ "--i": "2" }}>Send your dates, ask about a room or plan a group trip. Every message comes straight to the estate, and we reply within one working day, usually sooner on WhatsApp.</p>
          </div>
        </section>
      </div>
    </>
  );
}
