/* =====================================================================
   The Coffee Town — site settings. Change these, then rebuild.
   ===================================================================== */
const siteConfig = {
  // WhatsApp number with country code, digits only, e.g. "918884440537".
  // When set, every "Book now" button, the booking bar and the enquiry form open WhatsApp.
  whatsapp: '',
  whatsappMessage: 'Hi! I would like to book a stay at The Coffee Town.',

  // Where enquiries and "notify me" sign-ups go when WhatsApp isn't used.
  email: 'MoonlitHomestay@gmail.com',

  // Contact buttons (Call / WhatsApp / Instagram / Google). A button only shows once its value is filled in.
  phone: '',            // e.g. '+91 98765 43210'
  instagram: '',        // full link, e.g. 'https://www.instagram.com/thecoffeetown'
  googleBusiness: '',   // full link to the Google Business Profile
  mapsLink: 'https://maps.app.goo.gl/wgmkVhtFPWyJBXFS8',

  // Optional: a free Formspree form ID (https://formspree.io), e.g. "xyzabcd".
  // When set, the enquiry form and the email sign-ups are emailed to you automatically.
  formspreeId: '',
};
export default siteConfig;
