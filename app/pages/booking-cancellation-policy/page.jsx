import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/booking-cancellation-policy/Hero';
import Terms from '@/components/booking-cancellation-policy/Terms';
import Band from '@/components/booking-cancellation-policy/Band';

export const metadata = {
  title: "Booking & Cancellation Policy · The Coffee Town",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/booking-cancellation-policy" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <Hero />
      <Terms />
      <Band />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
