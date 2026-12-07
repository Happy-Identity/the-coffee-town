import siteConfig from '@/site.config';

/* Call / WhatsApp / Instagram / Google Business / Email / Directions buttons.
   Each one appears only when its value is set in site.config.js. */
export default function ContactLinks({ className = '', hideEmail = false }) {
  const c = siteConfig;
  const digits = (c.phone || '').replace(/[^0-9]/g, '');
  const wa = (c.whatsapp || digits).replace(/[^0-9]/g, '');
  const items = [
    digits && { k: 'call', label: 'Call', href: `tel:+${digits.length === 10 ? '91' + digits : digits}` },
    wa && { k: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${wa.length === 10 ? '91' + wa : wa}?text=${encodeURIComponent(c.whatsappMessage || '')}`, ext: true },
    c.instagram && { k: 'instagram', label: 'Instagram', href: c.instagram, ext: true },
    c.googleBusiness && { k: 'google', label: 'Google reviews', href: c.googleBusiness, ext: true },
    c.email && !hideEmail && { k: 'email', label: c.email, href: `mailto:${c.email}` },
    c.mapsLink && { k: 'map', label: 'Directions', href: c.mapsLink, ext: true },
  ].filter(Boolean);
  if (!items.length) return null;
  return (
    <ul className={`ct-contact-links ${className}`}>
      {items.map((i) => (
        <li key={i.k}>
          <a className={`ct-cl ct-cl--${i.k}`} href={i.href} {...(i.ext ? { target: '_blank', rel: 'noopener', 'data-no-transition': '' } : {})}>
            <span className="ct-cl__dot" aria-hidden="true" />{i.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
