import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/stay/Hero';
import Grid from '@/components/stay/Grid';
import Included from '@/components/stay/Included';
import Faq from '@/components/stay/Faq';
import Band from '@/components/stay/Band';

export const metadata = {
  title: "Stay · The Coffee Town",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/stay" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <Hero />
      <Grid />
      <Included />
      <Faq />
      <Band />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
