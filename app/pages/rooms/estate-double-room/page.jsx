import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RoomDetail from '@/components/room-estate-double-room/RoomDetail';

export const metadata = {
  title: "Estate Double Room · The Coffee Town Homestay, Chikmagalur · The Coffee Town",
  description: "A bright, spotless double room with two beds at The Coffee Town homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/rooms/estate-double-room" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <RoomDetail />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
