import { img, srcset } from '@/lib/images';
import { ROOMS, inr, MEALS } from '@/lib/rooms';

/* One room page (Couple Room, Family Room, Dormitory). Content comes from lib/rooms.js. */
export default function RoomDetail({ slug }) {
  const r = ROOMS.find((x) => x.slug === slug);
  const others = ROOMS.filter((x) => x.slug !== slug);
  const q = encodeURIComponent(r.name).replace(/%20/g, '+');
  return (
    <>
      <div id="shopify-section-template--ct__main" className="shopify-section">
        <section className="nx nx-detail-hero">
          <div className="nx-media " data-nx-parallax="">
            <img src={img(r.photo, 2400)} alt={r.name} srcSet={srcset(r.photo, r.sizes)} width={r.photoW} height={r.photoH} loading="eager" sizes="100vw" />
          </div>
          {" "}
          <div className="nx-wrap nx-detail-hero__inner">
            <p className="nx-eyebrow" style={{ color: "var(--nx-on-dark)" }} data-nx-reveal="">{`${r.count} · ${r.guests}`}</p>
            {" "}
            <h1 className="nx-title" data-nx-reveal="" style={{ "--i": "1" }}>{r.name}</h1>
            {" "}
            <p className="nx-body-l" style={{ maxWidth: "640px", color: "rgba(242,237,228,.86)", "--i": "2" }} data-nx-reveal="">{r.blurb}</p>
          </div>
        </section>
        {" "}
        <section className="nx nx-pad">
          <div className="nx-wrap">
            <div className="nx-specs" data-nx-reveal="">
              <div>
                <span className="nx-meta">Guests</span>
                <span className="nx-serif">{r.guests}</span>
              </div>
              {" "}
              <div>
                <span className="nx-meta">With breakfast & dinner</span>
                <span className="nx-serif">{inr(r.withFood)} / person</span>
              </div>
              {" "}
              <div>
                <span className="nx-meta">Stay only</span>
                <span className="nx-serif">{inr(r.stayOnly)} / person</span>
              </div>
            </div>
            {" "}
            <div className="nx-detail" style={{ marginTop: "96px" }}>
              <div>
                <p className="nx-eyebrow" style={{ marginBottom: "28px" }}>About the room</p>
                {" "}
                <div className="nx-rte" data-nx-reveal="">
                  {r.details.map((d, i) => <p key={i}>{d}</p>)}
                </div>
                {" "}
                <div className="nx-rte" style={{ marginTop: "56px" }} data-nx-reveal="">
                  <ul>{r.features.map((f) => <li key={f}>{f}</li>)}</ul>
                </div>
                <div className="ct-meals" data-nx-reveal="">
                  <p className="nx-eyebrow">Food plan includes</p>
                  <p><strong>Breakfast:</strong> {MEALS.breakfast}.</p>
                  <p><strong>Dinner:</strong> {MEALS.dinner}.</p>
                </div>
              </div>
              {" "}
              <aside className="nx-aside">
                <p className="nx-meta">With breakfast & dinner</p>
                {" "}
                <p>
                  <span className="nx-price" style={{ fontSize: "44px" }}>{" "}{inr(r.withFood)}</span>
                  {" "}
                  <span className="nx-body-s">/ person</span>
                </p>
                {" "}
                <p className="nx-body-s ct-room-terms">
                  Stay only (without food): <strong>{inr(r.stayOnly)} / person</strong><br />
                  Guests: <strong>{r.guests}</strong><br />
                  Minimum charge: <strong>{inr(r.minimum)}</strong>
                </p>
                {" "}
                <a className="nx-btn" href={`/pages/contact?via=whatsapp&room=${q}`}>Check availability</a>
                {" "}
                <a className="nx-arrowlink" href={`/pages/contact?room=${q}`}>
                  <span>Ask about this room</span>
                </a>
              </aside>
            </div>
          </div>
        </section>
        {" "}
        <section className="nx nx--light nx-pad">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow">Stay</p>
                <h2 className="nx-h2">{"You may "}<em>also like.</em></h2>
              </div>
              <div className="nx-head__aside">
                <a className="nx-arrowlink" href="/pages/stay"><span>All rooms</span></a>
              </div>
            </div>
            {" "}
            <div className="nx-grid">
              {others.map((o) => (
                <a key={o.slug} className="nx-card nx-card--blur nx-room-card" href={`/pages/rooms/${o.slug}`} data-cursor-label="View room">
                  <div className="nx-media ">
                    <img src={img(o.photo, 2400)} alt={o.name} srcSet={srcset(o.photo, o.sizes)} width={o.photoW} height={o.photoH} loading="lazy" sizes="33vw" />
                  </div>
                  {" "}
                  <div className="nx-room-card__meta">
                    <span className="nx-meta">{o.guestsShort}</span>
                    <span className="nx-body-s">From {inr(o.withFood)} / person</span>
                  </div>
                  {" "}
                  <h3 className="nx-card-title">{o.name}</h3>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
