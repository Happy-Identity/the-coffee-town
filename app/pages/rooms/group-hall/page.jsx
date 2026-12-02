import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RoomDetail from '@/components/room-group-hall/RoomDetail';

export const metadata = {
  title: "Group Hall · The Coffee Town Homestay, Chikmagalur · The Coffee Town",
  description: "A spacious group hall for families and friends at The Coffee Town homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/rooms/group-hall" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <RoomDetail />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
