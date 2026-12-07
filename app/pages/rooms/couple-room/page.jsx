import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RoomDetail from '@/components/RoomDetail';

export const metadata = {
  title: "Couple Room · The Coffee Town Homestay, Chikmagalur",
  description: "A private room for up to 2 guests at The Coffee Town, a family homestay on a coffee estate near Mullayanagiri, Chikmagalur. Breakfast and dinner included, or stay only.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/rooms/couple-room" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <RoomDetail slug="couple-room" />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
