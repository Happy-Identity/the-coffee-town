import ContactLinks from '@/components/ContactLinks';
import { img } from '@/lib/images';

/* Site header (from sections/nx-header.liquid). "current" is the page path, used to highlight the active menu link. */
const isCurrent = (current, url) =>
  current === url || (url === '/pages/stay' && current.startsWith('/pages/rooms/')) ? 'page' : undefined;

export default function Header({ current = '/' }) {
  return (
    <>
      <div id="shopify-section-sections--ct-header__nx_header" className="shopify-section">
        <div className="nx-header-wrap">
          <header className="nx nx-header">
            <div className="nx-header__bar">
              <a className="nx-header__logo has-image" href="/" style={{ "--logo-h": "56px", "--logo-h-m": "44px" }}>
                <span className="nx-header__logo-frame">
                  <img className="nx-header__logo-img" src="/images/the-coffee-town-emblem.png" alt="The Coffee Town" height="56" width="55" />
                </span>
                <span className="nx-header__logo-text">The Coffee Town</span>
              </a>
              {" "}
              <nav className="nx-header__nav" aria-label="Main">
                <ul>
                  <li>
                    <a href="/pages/our-story" aria-current={isCurrent(current, "/pages/our-story")}>Our Story</a>
                  </li>
                  {" "}
                  <li>
                    <a href="/pages/stay" aria-current={isCurrent(current, "/pages/stay")}>Stay</a>
                  </li>
                  {" "}
                  <li>
                    <a href="/pages/gallery" aria-current={isCurrent(current, "/pages/gallery")}>Gallery</a>
                  </li>
                  {" "}
                  <li>
                    <a href="/pages/coffee" aria-current={isCurrent(current, "/pages/coffee")}>Coffee</a>
                  </li>
                  {" "}
                  <li>
                    <a href="/pages/contact" aria-current={isCurrent(current, "/pages/contact")}>Contact</a>
                  </li>
                </ul>
              </nav>
              {" "}
              <div className="nx-header__end">
                <a className="nx-header__reserve" href="/pages/contact?via=whatsapp">
                  <span className="nx-reserve__label">Book now</span>
                  <span className="nx-reserve__icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <path d="M2 8h12M9 3.5 13.5 8 9 12.5"></path>
                    </svg>
                  </span>
                </a>
                {" "}
                <button type="button" className="nx-header__toggle" aria-expanded="false" aria-controls="NxMenu" aria-label="Menu">
                  <i></i>
                  <i></i>
                </button>
              </div>
            </div>
          </header>
        </div>
        {" "}
        <div className="nx-menu" id="NxMenu">
          <ul>
            <li>
              <a href="/pages/our-story" aria-current={isCurrent(current, "/pages/our-story")}>Our Story</a>
            </li>
            {" "}
            <li>
              <a href="/pages/stay" aria-current={isCurrent(current, "/pages/stay")}>Stay</a>
            </li>
            {" "}
            <li>
              <a href="/pages/gallery" aria-current={isCurrent(current, "/pages/gallery")}>Gallery</a>
            </li>
            {" "}
            <li>
              <a href="/pages/coffee" aria-current={isCurrent(current, "/pages/coffee")}>Coffee</a>
            </li>
            {" "}
            <li>
              <a href="/pages/contact" aria-current={isCurrent(current, "/pages/contact")}>Contact</a>
            </li>
          </ul>
          <a className="nx-menu__book" href="/pages/contact?via=whatsapp">Book your stay <span aria-hidden="true">→</span></a>
          {" "}
          <div className="nx-menu__foot"><ContactLinks only={["call","whatsapp","instagram","map"]} /><p>Moonlit Homestay · Joladalu, Chikmagalur<br /><a href="tel:+918884440537">+91 88844 40537</a></p></div>
        </div>
      </div>
    </>
  );
}
