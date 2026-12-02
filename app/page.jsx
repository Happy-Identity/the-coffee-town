import Header from '@/components/Header';
import Loader from '@/components/Loader';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import StackCards from '@/components/home/StackCards';
import Day from '@/components/home/Day';
import Quotes from '@/components/home/Quotes';
import Lake from '@/components/home/Lake';

/*
  Home page: hero video → pinned Stay/Coffee reveal → A day at The Coffee Town → guest reviews
  → estate map → footer.
  Other earlier sections are still in components/home/ (House, Rooms, Experiences, Coffee).
  To bring one back, import it here and place it inside <main>.
*/

export const metadata = {
  title: "The Coffee Town · Coffee Estate Homestay, Chikmagalur",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      {/* Preloader: home page only, first visit per browser tab */}
      <Loader />
      <div id="header-group"><Header current="/" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
        <Hero />
        <StackCards />
        <Day />
        <Quotes />
        <Lake />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
