import { img, srcset } from '@/lib/images';

/* Section "origin" (nx-split.liquid) */
export default function Origin() {
  return (
    <>
      <div id="shopify-section-template--ct__origin" className="shopify-section">
        <section className="nx nx-pad nx--light" id="estate-coffee">
          <div className="nx-wrap nx-split">
            <div>
              <div className="nx-media " data-nx-image="">
                <img src={img("Vector-1.png", 2400)} alt="" srcSet={srcset("Vector-1.png", [480,720,960,1280,1600])} width="1860" height="1020" loading="lazy" sizes="(min-width: 990px) 50vw, 100vw" />
              </div>
            </div>
            {" "}
            <div className="nx-split__text">
              <p className="nx-eyebrow" data-nx-reveal="">Origin</p>
              {" "}
              <h2 className="nx-h2l" data-nx-reveal="" style={{ "--i": "1" }}>
                {"Washed, sun-dried "}
                <em>and roasted on the estate.</em>
              </h2>
              {" "}
              <div className="nx-body" data-nx-reveal="" style={{ "--i": "2" }}>
                <p>Hand-picked red cherries dried on raised estate patio beds at 3,400 ft, under silver oak and pepper canopy near Mullayanagiri. High-grown mountain mist means slow bean density and sweetness.</p>
              </div>
              {" "}
              <div className="nx-notify" data-nx-reveal="" style={{ "--i": "3" }}>
                <form method="post" action="/contact#NxNotify" data-form="customer" id="NxNotify" className="nx-notify__form" acceptCharset="UTF-8">
                  <input type="hidden" name="form_type" value="customer" />
                  {" "}
                  <input type="hidden" name="contact[tags]" value="coffee-notify, newsletter" />
                  {" "}
                  <label className="visually-hidden" htmlFor="NxNotifyEmail-template--ct__origin">Email</label>
                  {" "}
                  <input id="NxNotifyEmail-template--ct__origin" type="email" name="contact[email]" required autoComplete="email" placeholder="Your email address" />
                  {" "}
                  <button className="nx-pill" type="submit">
                    <span className="nx-pill__label">Notify me</span>
                    <span className="nx-pill__icon" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
                        <path d="M2 8h12M9 3.5 13.5 8 9 12.5"></path>
                      </svg>
                    </span>
                  </button>
                </form>
                <p className="nx-notify__note">One email when we launch. No spam.</p>
                {" "}
                <a className="nx-notify__wa" href="/pages/contact?via=whatsapp" data-wa-text="Hi! Please notify me when The Coffee Town online coffee shop opens.">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"></path>
                  </svg>
                  <span>or get updates on WhatsApp</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
