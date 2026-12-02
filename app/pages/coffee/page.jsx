import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/coffee/Hero';
import Range from '@/components/coffee/Range';
import Origin from '@/components/coffee/Origin';
import Band from '@/components/coffee/Band';

export const metadata = {
  title: "Estate Coffee · The Coffee Town",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/coffee" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <Hero />
      <Range />
      <Origin />
      <Band />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
