import siteConfig from '@/site.config';
import ContactLinks from '@/components/ContactLinks';
/* Section "enquiry" (nx-contact.liquid) */
export default function Enquiry() {
  return (
    <>
      <div id="shopify-section-template--ct__enquiry" className="shopify-section">
        <section className="nx nx-pad" id="enquiry">
          <div className="nx-wrap nx-contact">
            <dl>
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <dt className="nx-meta">Address</dt>
                <dd>
                  {siteConfig.address.map((l, i) => (<span key={i}>{l}<br /></span>))}
                  <br />
                  <a className="nx-arrowlink" href={siteConfig.mapsLink} target="_blank" rel="noopener" data-no-transition="" style={{ marginTop: "10px" }}><span>Open in Google Maps</span></a>
                </dd>
              </div>
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <dt className="nx-meta">Call / WhatsApp</dt>
                <dd><a href="tel:+918884440537">{siteConfig.phone}</a></dd>
              </div>
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <dt className="nx-meta">Email</dt>
                <dd><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></dd>
              </div>
              <div data-nx-reveal="" style={{ "--i": "0" }}>
                <dt className="nx-meta">Reach us</dt>
                <dd><ContactLinks hideEmail /></dd>
              </div>
              <div data-nx-reveal="" style={{ "--i": "1" }}>
                <dt className="nx-meta">Getting here</dt>
                <dd>About 5 hours from Bengaluru by road. Share your pin and we will guide you the last stretch.</dd>
              </div>
              <div data-nx-reveal="" style={{ "--i": "2" }}>
                <dt className="nx-meta">Reply time</dt>
                <dd>Within 1 working day</dd>
              </div>
              <div data-nx-reveal="" style={{ "--i": "3" }}>
                <dt className="nx-meta">WhatsApp</dt>
                <dd>Usually answered within a few hours, 8 am – 9 pm</dd>
              </div>
              <div data-nx-reveal="" style={{ "--i": "4" }}>
                <dt className="nx-meta">Check-in</dt>
                <dd>From 1 pm</dd>
              </div>
              <div data-nx-reveal="" style={{ "--i": "5" }}>
                <dt className="nx-meta">Check-out</dt>
                <dd>By 11 am</dd>
              </div>
            </dl>
            {" "}
            <div>
              <h2 className="nx-h2" style={{ marginBottom: "36px" }}>Tell us about your trip</h2>
              {" "}
              <form method="post" action="/contact" data-form="contact" id="NxEnquiry" className="nx-form" acceptCharset="UTF-8">
                <input type="hidden" name="form_type" value="contact" />
                {" "}
                <div className="nx-field full">
                  <label htmlFor="NxName">Full name *</label>
                  <input id="NxName" name="contact[name]" autoComplete="name" required />
                </div>
                {" "}
                <div className="nx-field">
                  <label htmlFor="NxEmail">Email *</label>
                  <input id="NxEmail" type="email" name="contact[email]" autoComplete="email" required />
                </div>
                {" "}
                <div className="nx-field">
                  <label htmlFor="NxPhone">Phone *</label>
                  <input id="NxPhone" type="tel" name="contact[phone]" autoComplete="tel" required inputMode="tel" pattern="[0-9+ ()-]{10,}" title="Please enter a valid phone number (at least 10 digits)" />
                </div>
                {" "}
                <div className="nx-field">
                  <label htmlFor="NxArr">Arrival</label>
                  <input id="NxArr" type="date" name="contact[arrival]" data-param="arrival" />
                </div>
                {" "}
                <div className="nx-field">
                  <label htmlFor="NxDep">Departure</label>
                  <input id="NxDep" type="date" name="contact[departure]" data-param="departure" />
                </div>
                {" "}
                <div className="nx-field">
                  <label htmlFor="NxGst">Guests</label>
                  <input id="NxGst" name="contact[guests]" data-param="guests" placeholder="2 adults" />
                </div>
                {" "}
                <div className="nx-field">
                  <label htmlFor="NxRm">Room (optional)</label>
                  <select id="NxRm" name="contact[room]" data-param="room">
                    <option value="">Any room</option>
                    <option>Couple Room</option>
                    <option>Family Room</option>
                    <option>Dormitory</option>
                  </select>
                </div>
                {" "}
                <div className="nx-field full">
                  <label htmlFor="NxMsg">Message</label>
                  <textarea id="NxMsg" name="contact[body]"></textarea>
                </div>
                {" "}
                <label className="nx-check full">
                  <input type="checkbox" required />
                  {" "}
                  <span>I agree that The Coffee Town may keep my details to answer this enquiry, as described in the privacy policy.</span>
                </label>
                {" "}
                <div className="full">
                  <button className="nx-btn" type="submit">Send enquiry</button>
                </div>
              </form>
            </div>
          </div>
        </section>
        {" "}
        <script dangerouslySetInnerHTML={{ __html: "\n  (() => { const p = new URLSearchParams(location.search); document.querySelectorAll('#NxEnquiry [data-param]').forEach((f) => { const v = p.get(f.dataset.param); if (!v) return; if (f.tagName === 'SELECT') { [...f.options].forEach((o) => { if (o.text === v) f.value = o.value || o.text; }); } else f.value = v; }); })();\n" }} />
      </div>
    </>
  );
}
