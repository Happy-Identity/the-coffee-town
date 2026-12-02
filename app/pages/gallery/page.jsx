import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/gallery/Hero';
import Gallery from '@/components/gallery/Gallery';
import Moments from '@/components/gallery/Moments';
import Band from '@/components/gallery/Band';

export const metadata = {
  title: "Gallery · The Coffee Town",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/gallery" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <Hero />
      <Gallery />
      <Moments />
      <Band />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
