import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RoomDetail from '@/components/room-cosy-couple-room/RoomDetail';

export const metadata = {
  title: "Cosy Couple Room · The Coffee Town Homestay, Chikmagalur · The Coffee Town",
  description: "A quiet double room for couples at The Coffee Town homestay on a coffee estate near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/rooms/cosy-couple-room" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <RoomDetail />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
