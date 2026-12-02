import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/our-story/Hero';
import Timeline from '@/components/our-story/Timeline';
import Promise from '@/components/our-story/Promise';
import Hosts from '@/components/our-story/Hosts';
import Stay from '@/components/our-story/Stay';
import Gallery from '@/components/our-story/Gallery';
import Band from '@/components/our-story/Band';

export const metadata = {
  title: "Our Story · The Coffee Town",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/our-story" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <Hero />
      <Timeline />
      <Promise />
      <Hosts />
      <Stay />
      <Gallery />
      <Band />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
