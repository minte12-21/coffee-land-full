import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';
import DynamicMenu from '../components/Menu/DynamicMenu.jsx';

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main>
        <DynamicMenu />
      </main>
      <Footer />
    </>
  );
}
