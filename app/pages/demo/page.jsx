import Header from '@/components/Header';
import Loader from '@/components/Loader';
import Footer from '@/components/Footer';
import OpenHero from '@/components/home/OpenHero';
import StackCards from '@/components/home/StackCards';
import Day from '@/components/home/Day';
import Quotes from '@/components/home/Quotes';
import Lake from '@/components/home/Lake';

/*
  DEMO for the client: the home page with a hero video that opens from a small window to full screen as you scroll.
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
        <OpenHero />
        <StackCards />
        <Day />
        <Quotes />
        <Lake />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
