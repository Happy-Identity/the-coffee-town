import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy policy · The Coffee Town',
  description: 'How The Coffee Town homestay handles the details you share with us.',
};

/* Same markup and styling as Shopify's policy pages (styled in nx.css). Edit the text below. */
export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/policies/privacy-policy" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
        <div className="shopify-policy__container">
          <div className="shopify-policy__title"><h1>Privacy policy</h1></div>
          <div className="shopify-policy__body">
            <div className="rte">
              <p>Last updated: December 2026</p>
              <p>The Coffee Town is a family-run homestay on a coffee estate near Mullayanagiri, Chikmagalur. This policy explains what we collect when you visit this website or contact us, and how we use it.</p>
              <h2>What we collect</h2>
              <p>Only what you choose to send us: your name, phone number, email address, travel dates, number of guests and any message you write in the enquiry form, on WhatsApp or by email. If you ask to be notified when our estate coffee is available, we keep your email address for that purpose.</p>
              <h2>How we use it</h2>
              <ul>
                <li>To reply to your enquiry and arrange your stay.</li>
                <li>To send you the news you asked for, such as when our estate coffee launches. You can unsubscribe at any time.</li>
                <li>To meet our legal obligations as a homestay, such as keeping guest records.</li>
              </ul>
              <p>We never sell your details or share them for anyone else's marketing.</p>
              <h2>Services we use</h2>
              <p>Messages sent on WhatsApp or by email are handled by those services under their own privacy policies. The map on this site is provided by Google Maps and the fonts by Google Fonts. This website does not use advertising or tracking cookies.</p>
              <h2>Your choices</h2>
              <p>You can ask us at any time to see, correct or delete the details we hold about you. Just contact us through the contact page.</p>
              <h2>Changes</h2>
              <p>If we change this policy, we will update the date at the top of this page.</p>
            </div>
          </div>
        </div>
      </main>
      <footer><Footer /></footer>
    </>
  );
}
