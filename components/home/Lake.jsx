import { img, srcset } from '@/lib/images';

/* Section "lake" (nx-lake.liquid) */
export default function Lake() {
  return (
    <>
      <div id="shopify-section-template--ct__lake" className="shopify-section">
        <section className="nx" id="the-estate">
          <div className="nx-band" style={{ position: "relative" }}>
            <div className="nx-media " data-nx-parallax="">
              <img src={img("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", 2400)} alt="" srcSet={srcset("WhatsApp_Image_2026-11-28_at_10.41.06_PM_1.jpg", [480,720,960,1280])} width="1280" height="597" loading="lazy" sizes="100vw" />
            </div>
            {" "}
            <div className="nx-wrap nx-band__content">
              <h2 className="nx-display" data-nx-reveal="">
                {"Coffee by day. "}
                <em>Moonlight by night.</em>
              </h2>
              {" "}
              <p className="nx-meta" style={{ color: "rgba(242,237,228,.8)" }} data-nx-reveal="">Our homestay in the morning mist</p>
            </div>
          </div>
          {" "}
          <div className="nx-wrap nx-pad">
            <div className="nx-lake">
              <div className="nx-lake__map" role="img" aria-label="Map of the estate: The Coffee Town sits below Mullayanagiri in the Western Ghats, near Chikmagalur town, with Bengaluru to the east and Mangaluru to the west.">
                <svg viewBox="0 0 460 600" fill="none" aria-hidden="true">
                  <path className="nx-map-draw" stroke="var(--nx-on-dark)" strokeWidth="1.4" strokeLinejoin="round" d="M10 300L52 268L84 282L126 236L158 252L196 196L226 232L262 214L300 168L332 150L364 196L398 182L450 214"></path>
                  {" "}
                  <path className="nx-map-draw" stroke="var(--nx-on-dark)" strokeOpacity=".45" strokeWidth="1" d="M10 352C70 318 112 336 160 314C206 292 238 300 280 270C324 240 372 258 450 246"></path>
                  {" "}
                  <path className="nx-map-draw" stroke="var(--nx-on-dark)" strokeOpacity=".25" strokeWidth="1" d="M10 404C80 380 126 392 182 370C238 348 270 360 322 334C372 310 410 318 450 306"></path>
                  {" "}
                  <path className="nx-map-fade" stroke="var(--nx-champ)" strokeWidth="1" strokeDasharray="3 4" d="M446 548C410 520 372 494 330 470C292 448 262 430 232 400C206 374 186 344 172 318"></path>
                  {" "}
                  <g className="nx-map-fade" fill="#8f887d" fontFamily="var(--nx-sans)" fontSize="9" letterSpacing="1.8">
                    <circle cx="196" cy="196" r="2"></circle>
                    <text x="112" y="180">MULLAYANAGIRI</text>
                    {" "}
                    <circle cx="332" cy="150" r="2"></circle>
                    <text x="300" y="134">BABA BUDANGIRI</text>
                    {" "}
                    <circle cx="330" cy="470" r="2"></circle>
                    <text x="342" y="474">CHIKMAGALUR</text>
                    {" "}
                    <text x="356" y="586">BENGALURU →</text>
                    {" "}
                    <text x="14" y="586">← MANGALURU</text>
                    {" "}
                    <path d="M18 18V44M13 24L18 18L23 24" stroke="#8f887d" strokeWidth=".8"></path>
                    <text x="14" y="58" fontSize="8">N</text>
                    {" "}
                    <text x="14" y="112" fontSize="8">WESTERN GHATS</text>
                  </g>
                  {" "}
                  <g className="nx-map-fade nx-map-pin">
                    <circle className="nx-pin-pulse" cx="172" cy="318" r="9" stroke="var(--nx-champ)" strokeWidth="1"></circle>
                    <circle className="nx-pin-pulse nx-pin-pulse--2" cx="172" cy="318" r="9" stroke="var(--nx-champ)" strokeWidth="1"></circle>
                    <circle className="nx-pin-ring" cx="172" cy="318" r="9" stroke="var(--nx-champ)"></circle>
                    <circle className="nx-pin-dot" cx="172" cy="318" r="3.5" fill="var(--nx-champ)"></circle>
                    <text x="190" y="326" fill="var(--nx-on-dark)" fontFamily="var(--nx-serif)" fontSize="20" letterSpacing="1">Coffee Town</text>
                  </g>
                </svg>
              </div>
              {" "}
              <div className="nx-lake__info">
                <p className="nx-eyebrow" data-nx-reveal="">03 · The estate</p>
                <h2 className="nx-h2" data-nx-reveal="">
                  {"Below Mullayanagiri, "}
                  <em>Karnataka’s highest peak.</em>
                </h2>
                {" "}
                <div className="nx-body" data-nx-reveal="" style={{ "--i": "1" }}>
                  <p>The estate sits in the Western Ghats on the misty slopes below Mullayanagiri, among native silver oak, pepper vines and mountain springs. Mornings arrive in cloud, afternoons open up over the valley, and the nights are dark enough for real stargazing.</p>
                </div>
                {" "}
                <ul className="nx-dist">
                  <li data-nx-reveal="" style={{ "--i": "0" }}>
                    <span className="nx-dist__place">Mullayanagiri trails</span>
                    <span className="nx-meta">On foot</span>
                    <span className="nx-dist__time">Nearby</span>
                  </li>
                  {" "}
                  <li data-nx-reveal="" style={{ "--i": "1" }}>
                    <span className="nx-dist__place">Bengaluru</span>
                    <span className="nx-meta">By road</span>
                    <span className="nx-dist__time">About 5 hrs</span>
                  </li>
                  {" "}
                  <li data-nx-reveal="" style={{ "--i": "2" }}>
                    <span className="nx-dist__place">Nearest airports</span>
                    <span className="nx-meta">Mangaluru · Bengaluru</span>
                    <span className="nx-dist__time">4.5 hrs</span>
                  </li>
                </ul>
                {" "}
                <p className="nx-meta" data-nx-reveal="">Chikmagalur, Karnataka · 3,400 ft above sea level</p>
                <a className="nx-arrowlink" href="/pages/contact#getting-here">
                  <span>Getting here</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
