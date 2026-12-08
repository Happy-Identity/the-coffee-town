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
  googleBusiness: 'https://www.google.com/maps/place/Moonlit+Homestay/@13.3216514,75.6982087,17z/data=!4m11!3m10!1s0x3bbb27ae5bba54d9:0x62a97b7ede44cea2!5m2!4m1!1i2!8m2!3d13.3216514!4d75.6982087!9m1!1b1!16s%2Fg%2F11zyjwx56h',   // full link to the Google Business Profile
  mapsLink: 'https://www.google.com/maps?q=13.3215848,75.6986742',
  mapsEmbed: 'https://www.google.com/maps?q=13.3215848,75.6986742&z=15&output=embed',
  address: ['Moonlit Homestay, Mylimane Road', 'Near Government School, Joladalu', 'Chikmagalur, Karnataka 577130'],

  // Optional: a free Formspree form ID (https://formspree.io), e.g. "xyzabcd".
  // When set, the enquiry form and the email sign-ups are emailed to you automatically.
  formspreeId: '',

  // Google Sheet web app link (see docs/google-sheet-form/STEPS.md). When set, "Notify me" and newsletter
  // sign-ups are saved to the Google Sheet and an email alert is sent. Looks like https://script.google.com/macros/s/.../exec
  googleSheetUrl: '',
};
export default siteConfig;
