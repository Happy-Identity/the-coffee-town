import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/contact/Hero';
import Enquiry from '@/components/contact/Enquiry';
import Steps from '@/components/contact/Steps';
import Map from '@/components/contact/Map';
import Getting from '@/components/contact/Getting';
import Faq from '@/components/contact/Faq';

export const metadata = {
  title: "Contact · The Coffee Town",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/contact" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <Hero />
      <Enquiry />
      <Steps />
      <Map />
      <Getting />
      <Faq />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
