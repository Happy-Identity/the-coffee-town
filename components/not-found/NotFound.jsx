/* Section "main" (nx-404.liquid) */
export default function NotFound() {
  return (
    <>
      <div id="shopify-section-template--ct__main" className="shopify-section">
        <section className="nx nx-404">
          <div className="nx-wrap">
            <p className="nx-eyebrow">404 — Page not found</p>
            {" "}
            <h1 className="nx-title">
              {"This trail "}
              <em>leads nowhere.</em>
            </h1>
            {" "}
            <p className="nx-body-l" style={{ maxWidth: "560px" }}>The page you were looking for has moved, or never existed. The estate is still where we left it.</p>
            {" "}
            <div className="nx-band-cta__actions">
              <a className="nx-btn" href="/">Back to the home page</a>
              <a className="nx-btn nx-btn--ghost nx-btn--plain" href="/pages/contact">Book now</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
