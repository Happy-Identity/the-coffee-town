import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NotFound from '@/components/not-found/NotFound';

export const metadata = {
  title: "Page not found · The Coffee Town",
  description: "A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.",
};

export default function Page() {
  return (
    <>
      <div id="header-group"><Header current="/404" /></div>
      <main id="MainContent" className="content-for-layout" role="main">
      <NotFound />
      </main>
      <footer><Footer /></footer>
    </>
  );
}
