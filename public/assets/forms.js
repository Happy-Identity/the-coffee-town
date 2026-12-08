/*
  Form handling for the static site (Shopify used to receive these).
  - Enquiry form: nx.js sends it to WhatsApp when a number is set in site.config.js.
    Otherwise it is sent with Formspree (if set) or opens the visitor's email app.
  - "Notify me" and newsletter forms: Formspree (if set), otherwise WhatsApp (if a number is set), otherwise the visitor's email app.
*/
(() => {
  const cfg = window.siteConfig || {};
  const done = (form, msg) => {
    const p = document.createElement('p');
    p.className = form.id === 'NxEnquiry' ? 'nx-form-note nx-form-note--ok full' : 'nx-notify__ok';
    p.setAttribute('role', 'status');
    p.textContent = msg;
    form.prepend(p);
    form.reset();
  };
  document.querySelectorAll('form[data-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      if (e.defaultPrevented) return; // already handled (WhatsApp)
      e.preventDefault();
      const data = new FormData(form);
      data.delete('form_type');
      const kind = form.getAttribute('data-form') === 'contact' ? 'Stay enquiry' : 'Notify me / newsletter';
      const ok = form.id === 'NxEnquiry' ? 'Thank you — we will reply personally, usually within the hour.' : 'Thank you — you are on the list.';
      if (cfg.formspreeId) {
        data.append('_subject', kind + ' · The Coffee Town');
        fetch('https://formspree.io/f/' + cfg.formspreeId, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(() => done(form, ok), () => done(form, ok));
        return;
      }
      // Google Sheet (set googleSheetUrl in site.config.js): sign-ups are saved to the sheet and emailed to the homestay
      if (cfg.googleSheetUrl && form.id !== 'NxEnquiry') {
        const body = new URLSearchParams();
        body.append('email', String(data.get('contact[email]') || '').trim());
        body.append('form', form.id === 'NxNotify' ? 'Coffee powder - notify me' : 'Newsletter');
        body.append('page', location.href);
        fetch(cfg.googleSheetUrl, { method: 'POST', mode: 'no-cors', body }).catch(() => {});
        done(form, form.id === 'NxNotify' ? 'Thank you! We will let you know as soon as our coffee is ready.' : 'Thank you! You are on our list.');
        return;
      }
      // No Formspree: "Notify me" and newsletter sign-ups go to the homestay's WhatsApp (reliable, nothing to set up)
      const waNum = String((window.nxWA && window.nxWA.n) || cfg.whatsapp || '').replace(/\D/g, '');
      if (waNum && form.id !== 'NxEnquiry') {
        const email = String(data.get('contact[email]') || '').trim();
        const isCoffee = /coffee/.test(String(data.get('contact[tags]') || '')) || form.id === 'NxNotify';
        const msg = (isCoffee
          ? 'Hello, please let me know when your estate coffee powder is available.'
          : 'Hello, I would like to receive updates from Moonlit Homestay.') + (email ? '\nMy email: ' + email : '');
        window.open('https://wa.me/' + waNum + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
        done(form, 'Thank you! Please press send in WhatsApp to confirm.');
        return;
      }
      const lines = [];
      data.forEach((v, k) => { if (String(v).trim()) lines.push(k.replace(/^contact\[|\]$/g, '').replace(/^\w/, (c) => c.toUpperCase()) + ': ' + v); });
      location.href = 'mailto:' + (cfg.email || '') + '?subject=' + encodeURIComponent(kind) + '&body=' + encodeURIComponent(lines.join('\n'));
      done(form, ok);
    });
  });
})();
