import Header from '@/components/Header';
import Loader from '@/components/Loader';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import Statement from '@/components/home/Statement';
import StackCards from '@/components/home/StackCards';
import Day from '@/components/home/Day';
import Quotes from '@/components/home/Quotes';
import Lake from '@/components/home/Lake';

/*
  DEMO for the client: the home page with the normal hero video, then a big sentence whose words light up as you scroll (and dim again on the way back up).
  The live home page (app/page.jsx) is unchanged. Not listed in search engines.
*/
export const metadata = {
  title: "The Coffee Town · Scroll film demo",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <Loader />
      <div id="header-group"><Header current="/" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
        <Hero />
        <Statement />
        <StackCards />
        <Day />
        <Quotes />
        <Lake />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
