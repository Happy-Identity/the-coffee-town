'use client';
import { useEffect, useRef } from 'react';

/*
  Home page: "Estate coffee" (first, right after Our story, client request 8 Dec) and "Stay" as one pinned, full-screen scene.
  The first card sits underneath (class ct-scene--stay = 'under' role), the second rises over it (ct-scene--coffee = 'over' role).
  While you scroll through this section the screen stays still and:
    1. the Stay scene is shown (its text fades in),
    2. the Coffee scene wipes UP over it like a rising curtain (thin gold edge on top),
       while the Stay photo slowly zooms + darkens and its text drifts away,
    3. the Coffee text fades in, then the page continues.
  Styles: app/styles/stack-cards.css. To change text, edit SCENES below.
*/
const SCENES = [
  {
    id: 'coffee',
    index: '01',
    eyebrow: 'Estate coffee powder',
    badge: 'Coming soon',
    title: 'Estate coffee powder,',
    titleAccent: 'coming soon.',
    quote: 'Made from the best beans, by the best hands.',
    quoteTop: 'From the best plants to your best mornings and evenings.', // moved here from the opening film (client, 8 Dec)
    text: 'Our own single-origin Arabica coffee powder, hand-picked on the estate at 3,400 ft, sun-dried and roasted in small batches, is coming soon. Leave your details and be the first to know when it is ready.',
    facts: [
      { value: '100%', label: 'Estate grown' },
      { value: '4th', label: 'Generation growers' },
      { value: 'Small', label: 'Batch roasted' },
    ],
    image: '/images/estate-coffee-cherries-hd.jpg',
    imageMobile: '/images/estate-coffee-cherries-m.jpg',
    imageAlt: 'Ripe coffee cherries on the estate',
    primary: { label: 'Get notified', href: '/pages/coffee#NxNotify' },
    secondary: {
      label: 'Notify me on WhatsApp',
      href: '/pages/contact?via=whatsapp',
      waText: 'Hi! Please let me know when The Coffee Town estate coffee is available.',
    },
  },
  {
    id: 'stay',
    index: '02',
    eyebrow: 'Stay at the estate',
    title: 'Stay inside',
    titleAccent: 'the estate.',
    text: 'A couple room, a family room and a dormitory for groups, in our two-storey family homestay wrapped in coffee and mist near Mullayanagiri. Breakfast and dinner are cooked at home, or choose a stay-only booking.',
    facts: [
      { value: '3', label: 'Room types' },
      { value: '₹1,300', label: 'From / person' },
      { value: '3,400 ft', label: 'Above sea level' },
    ],
    image: '/images/estate-stay-house.jpg',
    imageMobile: '/images/estate-stay-house-m.jpg', // client's real photo, phones only
    imageAlt: 'The Coffee Town homestay in the morning mist',
    primary: { label: 'Explore rooms', href: '/pages/stay' },
    secondary: { label: 'Book on WhatsApp', href: '/pages/contact?via=whatsapp' },
  },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // gentle start and gentle finish

export default function StackCards() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = false; // animations play for everyone
    const stay = el.querySelector('.ct-scene--stay');
    const coffee = el.querySelector('.ct-scene--coffee');

    // Stay text fades in when the section arrives
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) stay.classList.add('is-in'); });
    }, { threshold: 0.3 });
    io.observe(el);

    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = clamp(-r.top / travel);              // 0 → 1 through the section
      const w = reduce ? (p > 0.5 ? 1 : 0) : ease(clamp((p - 0.12) / 0.62)); // the wipe
      el.style.setProperty('--p', p.toFixed(4));
      el.style.setProperty('--w', w.toFixed(4));
      el.classList.toggle('is-second', w > 0.55);
      coffee.classList.toggle('is-in', w > 0.72);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="ct-reveal" ref={root} aria-label="Stay and estate coffee">
      <div className="ct-reveal__sticky">
        {SCENES.map((s, i) => (
          <article key={s.id} id={s.id} className={`ct-scene ct-scene--${i === 0 ? 'stay' : 'coffee'} ct-scene--is-${s.id}`}>
            <div className="ct-scene__media">
              <picture>
                {s.imageMobile && <source media="(max-width: 749px)" srcSet={s.imageMobile} />}
                <img src={s.image} alt={s.imageAlt} />
              </picture>
            </div>
            <div className="ct-scene__shade" aria-hidden="true" />
            <div className="ct-scene__inner">
              <div className="ct-scene__content">
                <p className="ct-scene__eyebrow" style={{ '--i': 0 }}>
                  <span className="ct-scene__index">{s.index}</span>
                  {s.eyebrow}
                  {s.badge && <span className="ct-scene__badge">{s.badge}</span>}
                </p>
                <h2 className="ct-scene__title" style={{ '--i': 1 }}>
                  {s.title} <em>{s.titleAccent}</em>
                </h2>
                {s.quoteTop && <blockquote className="ct-scene__quote ct-scene__quote--top" style={{ '--i': 2 }}>“{s.quoteTop}”</blockquote>}
                {s.quote && <blockquote className="ct-scene__quote" style={{ '--i': 2 }}>“{s.quote}”</blockquote>}
                <p className="ct-scene__text" style={{ '--i': 2 }}>{s.text}</p>
                <ul className="ct-scene__facts" style={{ '--i': 3 }}>
                  {s.facts.map((f) => (
                    <li key={f.label}>
                      <span className="ct-scene__fact-value">{f.value}</span>
                      <span className="ct-scene__fact-label">{f.label}</span>
                    </li>
                  ))}
                </ul>
                <div className="ct-scene__actions" style={{ '--i': 4 }}>
                  <a className="nx-btn" href={s.primary.href}>{s.primary.label}</a>
                  <a className="nx-arrowlink ct-scene__link" href={s.secondary.href} data-wa-text={s.secondary.waText}>
                    <span>{s.secondary.label}</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* thin gold edge that rides on top of the rising Coffee scene */}
        <span className="ct-reveal__edge" aria-hidden="true" />

        {/* progress: 01 / 02 with a gold line */}
        <div className="ct-reveal__progress" aria-hidden="true">
          <span className="ct-reveal__num">
            <span className="ct-reveal__num-a">01</span>
            <span className="ct-reveal__num-b">02</span>
          </span>
          <span className="ct-reveal__bar"><span /></span>
          <span className="ct-reveal__total">02</span>
        </div>
      </div>
    </section>
  );
}
