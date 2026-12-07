import { img, srcset } from '@/lib/images';
import siteConfig from '@/site.config';
import ContactLinks from '@/components/ContactLinks';

/* Site footer (from sections/nx-footer.liquid). */
export default function Footer() {
  return (
    <>
      <div id="shopify-section-sections--ct-footer__nx_footer" className="shopify-section">
        <footer className="nx nx-footer">
          <div className="nx-foot-cta">
            <div className="nx-media " data-nx-parallax="">
              <img src={img("estate-moonlit.jpg")} alt="" width="1600" height="1080" loading="lazy" sizes="100vw" />
            </div>
            {" "}
            <div className="nx-wrap nx-foot-cta__inner">
              <p className="nx-eyebrow" style={{ color: "var(--nx-on-dark)" }} data-nx-reveal="">Chikmagalur · Karnataka</p>
              <h2 className="nx-display" data-nx-reveal="" style={{ "--i": "1" }}>
                {"Come for the moonlight. "}
                <em>Stay for the morning cup.</em>
              </h2>
              <a className="nx-btn" href="/pages/contact?via=whatsapp" data-nx-reveal="" style={{ "--i": "2" }}>Book your stay</a>
            </div>
            {" "}
            <div className="nx-foot-cta__word" aria-hidden="true" data-nx-reveal="">
              <p className="nx-word" style={{ fontSize: "clamp(46px, 10.5vw, 160px)" }}>The Coffee Town</p>
            </div>
          </div>
          {" "}
          <div className="nx-wrap">
            <div className="nx-foot-grid">
              <div className="nx-foot-brand">
                <a className="nx-foot-brand__logo" href="/" style={{ width: "190px" }}>
                  <img src="/images/the-coffee-town-logo.png" alt="The Coffee Town" loading="lazy" width="190" height="240" />
                </a>
                <p className="nx-foot-brand__addr">Near Mullayanagiri Hills, Chikmagalur, Karnataka</p>
                {" "}
                <div className="nx-foot-brand__links"><ContactLinks /></div>
                {" "}
                <p className="nx-foot-brand__note">We reply by email or WhatsApp within one working day. WhatsApp is usually answered within a few hours, 8 am – 9 pm.</p>
              </div>
              {" "}
              <div className="nx-foot-col">
                <p className="nx-foot-col__title">Stay</p>
                {" "}
                <ul>
                  <li>
                    <a href="/pages/stay">{"Rooms & stays"}</a>
                  </li>
                  <li>
                    <a href="/pages/booking-cancellation-policy">{"Booking & cancellation"}</a>
                  </li>
                  <li>
                    <a href="/pages/contact">Plan your stay</a>
                  </li>
                </ul>
              </div>
              {" "}
              <div className="nx-foot-col">
                <p className="nx-foot-col__title">The Estate</p>
                {" "}
                <ul>
                  <li>
                    <a href="/pages/our-story">Our story</a>
                  </li>
                  <li>
                    <a href="/pages/gallery">Gallery</a>
                  </li>
                  <li>
                    <a href="/pages/coffee">
                      <span className="nx-foot-link__main">Estate coffee</span>
                      <small className="nx-foot-link__note">coming soon</small>
                    </a>
                  </li>
                  <li>
                    <a href="/pages/contact">Contact</a>
                  </li>
                </ul>
              </div>
              {" "}
              <div className="nx-foot-col">
                <p className="nx-foot-col__title">Follow</p>
                {" "}
                <ul>
                  {siteConfig.instagram && (<li><a href={siteConfig.instagram} target="_blank" rel="noopener" data-no-transition="">Instagram</a></li>)}
                  {siteConfig.googleBusiness && (<li><a href={siteConfig.googleBusiness} target="_blank" rel="noopener" data-no-transition="">Google reviews</a></li>)}
                  {siteConfig.email && (<li><a href={`mailto:${siteConfig.email}`}>Email us</a></li>)}
                  <li>
                    <a href={siteConfig.mapsLink} target="_blank" rel="noopener" data-no-transition="">Directions</a>
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="nx-foot-row">
              <div className="nx-foot-map">
                <div className="nx-foot-map__frame">
                  <iframe title="Map: Mullayanagiri, Chikmagalur, Karnataka" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Mullayanagiri%2C+Chikmagalur%2C+Karnataka&output=embed"></iframe>
                </div>
                {" "}
                <a className="nx-arrowlink" href={siteConfig.mapsLink} target="_blank" rel="noopener" data-no-transition="">
                  <span>Get directions</span>
                </a>
              </div>
              {" "}
              <div className="nx-foot-news">
                <p className="nx-foot-col__title">Letters from the estate</p>
                {" "}
                <p className="nx-foot-news__text">One letter a season: harvest news, new roasts and the dates our regulars book first.</p>
                {" "}
                <form method="post" action="/contact#NxNewsletter" data-form="customer" id="NxNewsletter" acceptCharset="UTF-8">
                  <input type="hidden" name="form_type" value="customer" />
                  {" "}
                  <input type="hidden" name="contact[tags]" value="newsletter" />
                  {" "}
                  <label className="visually-hidden" htmlFor="NxNewsEmail">Email</label>
                  {" "}
                  <input id="NxNewsEmail" type="email" name="contact[email]" required autoComplete="email" placeholder="Your email address" />
                  {" "}
                  <button className="nx-btn" type="submit">Subscribe</button>
                </form>
                {" "}
                <p className="nx-foot-news__note">We never share your address. Unsubscribe in one click.</p>
              </div>
            </div>
            {" "}
            <p className="nx-foot-awards">
              <span>4th-generation family estate</span>
              <span>Direct booking, no commission</span>
              <span>Estate coffee coming soon</span>
            </p>
          </div>
          {" "}
          <div className="nx-foot-bottom">
            <div className="nx-wrap">
              <span>© 2026 The Coffee Town — Coffee-estate homestay, Chikmagalur</span>
              {" "}
              <nav>
                <a href="/pages/booking-cancellation-policy">Booking terms</a>
                <a href="/policies/privacy-policy">Privacy</a>
                {" "}
                <a className="nx-arrowlink" href="#top" style={{ color: "var(--nx-on-dark)" }}>
                  <span>Back to top</span>
                </a>
              </nav>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
