import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RoomDetail from '@/components/RoomDetail';

export const metadata = {
  title: "Dormitory · The Coffee Town Homestay, Chikmagalur",
  description: "A dormitory for groups of 6 to 15 guests at The Coffee Town, a family homestay on a coffee estate near Mullayanagiri, Chikmagalur. Breakfast and dinner included, or stay only.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/pages/rooms/dormitory" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <RoomDetail slug="dormitory" />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
