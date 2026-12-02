/*
  Form handling for the static site (Shopify used to receive these).
  - Enquiry form: nx.js sends it to WhatsApp when a number is set in site.config.js.
    Otherwise it is sent with Formspree (if set) or opens the visitor's email app.
  - "Notify me" and newsletter forms: Formspree (if set) or the visitor's email app.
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
      const lines = [];
      data.forEach((v, k) => { if (String(v).trim()) lines.push(k.replace(/^contact\[|\]$/g, '').replace(/^\w/, (c) => c.toUpperCase()) + ': ' + v); });
      location.href = 'mailto:' + (cfg.email || '') + '?subject=' + encodeURIComponent(kind) + '&body=' + encodeURIComponent(lines.join('\n'));
      done(form, ok);
    });
  });
})();
