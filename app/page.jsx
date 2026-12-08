import Header from '@/components/Header';
import Loader from '@/components/Loader';
import Footer from '@/components/Footer';
import ScrubVideo from '@/components/home/ScrubVideo';
import Explore from '@/components/home/Explore';
import Statement from '@/components/home/Statement';
import StackCards from '@/components/home/StackCards';
import Day from '@/components/home/Day';
import Quotes from '@/components/home/Quotes';
import Lake from '@/components/home/Lake';

/*
  Home page: scroll-controlled estate film (ScrubVideo) → places to explore around the homestay (Explore) → words light up (Statement) → pinned Stay/Coffee reveal → A day at The Coffee Town → guest reviews
  → estate map → footer.
  Other earlier sections are still in components/home/ (Hero video, House, Rooms, Experiences, Coffee).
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
        <ScrubVideo />
        <Explore />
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
