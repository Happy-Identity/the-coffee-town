/* =====================================================================
   The Coffee Town — site settings. Change these, then rebuild.
   ===================================================================== */
const siteConfig = {
  // WhatsApp number with country code, digits only, e.g. "918884440537".
  // When set, every "Book now" button, the booking bar and the enquiry form open WhatsApp.
  whatsapp: '918884440537',
  whatsappMessage: 'Hi! I would like to book a stay at The Coffee Town.',

  // Where enquiries and "notify me" sign-ups go when WhatsApp isn't used.
  email: 'MoonlitHomestay@gmail.com',

  // Contact buttons (Call / WhatsApp / Instagram / Google). A button only shows once its value is filled in.
  phone: '+91 88844 40537',
  instagram: 'https://www.instagram.com/moonlit_homestay_ckm/',
  googleBusiness: '',   // full link to the Google Business Profile
  mapsLink: 'https://www.google.com/maps?q=13.3215848,75.6986742',
  mapsEmbed: 'https://www.google.com/maps?q=13.3215848,75.6986742&z=15&output=embed',
  address: ['Moonlit Homestay, Mylimane Road', 'Near Government School, Joladalu', 'Chikmagalur, Karnataka 577130'],

  // Optional: a free Formspree form ID (https://formspree.io), e.g. "xyzabcd".
  // When set, the enquiry form and the email sign-ups are emailed to you automatically.
  formspreeId: '',
};
export default siteConfig;
