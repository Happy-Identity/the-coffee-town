import { img, srcset } from '@/lib/images';
import { ROOMS, inr } from '@/lib/rooms';

/* Section "grid": all room types (content in lib/rooms.js) */
export default function Grid() {
  return (
    <>
      <div id="shopify-section-template--ct__grid" className="shopify-section">
        <section className="nx nx-pad" id="all-rooms">
          <div className="nx-wrap">
            <h2 className="nx-h2" style={{ marginBottom: "40px" }} data-nx-reveal="">{"Rooms & group stays"}</h2>
            {" "}
            <div className="nx-tabs" data-nx-filter="" role="group" aria-label="Filter rooms">
              <button type="button" className="nx-tab" data-value="all" aria-pressed="true">All</button>
              {" "}
              <button type="button" className="nx-tab" data-value="Room" aria-pressed="false">Rooms</button>
              <button type="button" className="nx-tab" data-value="Dorm" aria-pressed="false">Dormitory</button>
            </div>
            {" "}
            <div className="nx-grid">
              {ROOMS.map((r, i) => (
                <a key={r.slug} className="nx-card nx-card--blur nx-room-card" href={`/pages/rooms/${r.slug}`} data-cat={r.cat} data-cursor-label="View room" data-nx-reveal="" style={{ "--i": String(i) }}>
                  <div className="nx-media ">
                    <img src={img(r.photo, 2400)} alt={r.name} srcSet={srcset(r.photo, r.sizes)} width={r.photoW} height={r.photoH} loading="lazy" sizes="(min-width: 990px) 33vw, 50vw" />
                  </div>
                  {" "}
                  <div className="nx-room-card__meta">
                    <span className="nx-meta">{r.count} · {r.guestsShort}</span>
                    <span className="nx-body-s">
                      {"From "}
                      <span className="nx-price" style={{ fontSize: "22px", color: "var(--fg)" }}>{" "}{inr(r.withFood)}</span>
                      {" / person"}
                    </span>
                  </div>
                  {" "}
                  <h3 className="nx-card-title">{r.name}</h3>
                  {" "}
                  <p className="nx-body-s">{r.blurb}</p>
                  <p className="nx-body-s ct-room-note">With breakfast &amp; dinner · Stay only {inr(r.stayOnly)} / person · Minimum {inr(r.minimum)}</p>
                </a>
              ))}
            </div>
            {" "}
            <p className="nx-body" data-nx-empty="" hidden>Nothing in this category just now. Try All, or ask us about a room by name.</p>
          </div>
        </section>
      </div>
    </>
  );
}
