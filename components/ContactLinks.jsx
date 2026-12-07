import siteConfig from '@/site.config';

/* Call / WhatsApp / Instagram / Google Business / Email / Directions buttons.
   Each one appears only when its value is set in site.config.js. */
const I = {
  call: <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1Z" />,
  whatsapp: <><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M9 7.8c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5a6.4 6.4 0 0 0 3 2.6c.2.1.4 0 .5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .5-.2 1.2-.8 1.6-.6.4-1.6.6-3-.1a9.6 9.6 0 0 1-4.3-3.9c-.8-1.4-.6-2.5-.1-3.3Z" /></>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.3" cy="6.7" r="1.2" /></>,
  google: <path d="M20.6 10.2H12v3.7h4.9c-.5 2.4-2.5 3.7-4.9 3.7a5.6 5.6 0 1 1 3.6-9.9l2.7-2.7A9.4 9.4 0 1 0 12 21.4c4.7 0 9-3.4 9-9.4 0-.6-.1-1.2-.4-1.8Z" />,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" /></>,
  map: <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />,
};

export default function ContactLinks({ className = '', hideEmail = false, iconsOnly = false, only = null }) {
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
  ].filter(Boolean).filter((i) => !only || only.includes(i.k));
  if (!items.length) return null;
  return (
    <ul className={`ct-contact-links ${iconsOnly ? 'ct-contact-links--icons' : ''} ${className}`}>
      {items.map((i) => (
        <li key={i.k}>
          <a aria-label={i.label} className={`ct-cl ct-cl--${i.k}`} href={i.href} {...(i.ext ? { target: '_blank', rel: 'noopener', 'data-no-transition': '' } : {})}>
            <svg className="ct-cl__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{I[i.k]}</svg>{iconsOnly ? <span className="visually-hidden">{i.label}</span> : <span>{i.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
