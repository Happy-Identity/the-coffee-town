import { img } from '@/lib/images';
import siteConfig from '@/site.config';

/* Real Google reviews of Moonlit Homestay (short excerpts in the guests' own words). To add one, copy a block in REVIEWS. */
const REVIEWS = [
  { text: 'The stay was absolutely amazing, surrounded by beautiful nature and a peaceful atmosphere. The food was delicious, freshly prepared, and truly satisfying.', name: 'Inayath Zikrulla', image: '/images/day-night-real.jpg', meta: '', photo: '/images/reviews/inayath-zikrulla.jpg' },
  { text: 'The host Sachin was incredibly warm, welcoming, and attentive throughout our stay. The property is new, very clean, and beautifully maintained.', name: 'Manish Rao', image: '/images/day-morning-mist.jpg', meta: 'Local Guide', photo: '/images/reviews/manish-rao.jpg' },
  { text: 'This place is peaceful between coffee estate, good hospitality and good food. Had a great experience.', name: 'Chandrashekar Chandra', image: '/images/review-estate.jpg', meta: '' },
  { text: 'Stayed at the Dorms here. Very nice stay between the farm. The host Sachin is very helpful and will help you with everything.', name: 'B R Naveen', image: '/images/day-evening-real.jpg', meta: 'Local Guide', photo: '/images/reviews/br-naveen.jpg' },
  { text: 'A peaceful stay in between green lush. Absolutely a destination for calm and relaxing stay and the hosts are very accommodating and friendly.', name: 'swrc 7', image: '/images/estate-stay-house-m.jpg', meta: 'Local Guide', photo: '/images/reviews/swrc-7.jpg' },
  { text: 'Had a wonderful stay. The property was beautiful and peaceful and surrounded by coffee plantation. Food was delicious. Worth of recommending.', name: 'Jagan Jak', image: '/images/review-room.jpg', meta: '' },
  { text: 'This winter, you can experience the refreshing cold weather, enjoy a cozy campfire, and create unforgettable memories with your friends. The hospitality, ambience, and overall experience were truly exceptional.', name: "Prajwal D'souza", image: '/images/review-house.jpg', meta: '', photo: '/images/reviews/prajwal-dsouza.jpg' },
  { text: 'Wonderful location, you can feel the peace because of the location surrounded with coffee estate, elegant greenery. Would recommend to friends and relatives.', name: 'ASR Aluminium 12', image: '/images/estate-stay-house-m.jpg', meta: '' },
  { text: 'What a wonderful location, full of greenery, awesome atmosphere. If you are planning with friends for a dormitory stay, fun and games, best place.', name: 'shrikanth A.M.', image: '/images/review-estate.jpg', meta: '' },
];

/* Section "quotes" (nx-quotes.liquid) */
export default function Quotes() {
  return (
    <>
      <div id="shopify-section-template--ct__quotes" className="shopify-section">
        <section className="nx nx-pad nx-quotes" id="in-their-words">
          <div className="nx-wrap">
            <div className="nx-head">
              <div className="nx-head__title">
                <p className="nx-eyebrow" data-nx-reveal="">Google reviews · ★★★★★</p>
                {" "}
                <h2 className="nx-h2" data-nx-reveal="" style={{ "--i": "1" }}>
                  {"Notes from "}
                  <em>our guests.</em>
                </h2>
              </div>
              {" "}
              <div className="nx-head__aside">
                <div className="nx-body-s" data-nx-reveal="">
                  <p>Real reviews from our guests on Google. Every one is five stars.</p>
                </div>
              </div>
            </div>
            {" "}
            <div className="nx-quotes__frame">
              <div className="nx-quotes__photo">
                <div className="nx-media">
                  {REVIEWS.map((r, i) => (
                    <img key={r.name} src={r.image} alt="" loading="lazy" className={i === 0 ? "is-active" : undefined} />
                  ))}
                </div>
              </div>
              {" "}
              <div className="nx-quotes__text" aria-live="polite">
                {REVIEWS.map((r, i) => (
                  <figure key={r.name} className="nx-quote-slide" style={{ margin: "0" }} hidden={i !== 0}>
                    <blockquote style={{ margin: "0" }}>
                      <p className="nx-quote">{r.text}</p>
                    </blockquote>
                    <figcaption className="nx-quote-who ct-review-who">
                      {r.photo
                        ? <img className="ct-review-avatar" src={r.photo} alt="" width="56" height="56" loading="lazy" />
                        : <span className="ct-review-avatar ct-review-avatar--initial" aria-hidden="true">{r.name[0]}</span>}
                      <span className="ct-review-id">
                      <strong>{r.name}</strong>
                      <span className="nx-body-s ct-review-meta"><span className="ct-stars" aria-label="5 out of 5 stars">★★★★★</span> Google review{r.meta ? ` · ${r.meta}` : ""}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
                {siteConfig.googleBusiness && (
                  <a className="nx-arrowlink ct-review-all" href={siteConfig.googleBusiness} target="_blank" rel="noopener noreferrer"><span>Read all reviews on Google</span></a>
                )}
                <div className="nx-quotes__nav">
                  <button type="button" className="nx-arrow" data-step="-1" aria-label="Previous note">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                      <path d="M20 12H4M10 6l-6 6 6 6"></path>
                    </svg>
                  </button>
                  {" "}
                  <button type="button" className="nx-arrow" data-step="1" aria-label="Next note">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                      <path d="M4 12h16M14 6l6 6-6 6"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
