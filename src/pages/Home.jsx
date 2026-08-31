import Navbar from '../components/Navbar/Navbar.jsx';
import Hero from '../components/Hero/Hero.jsx';
import Rooms from '../components/Rooms/Rooms.jsx';
// import OutdoorSeating from '../components/OutdoorSeating/OutdoorSeating.jsx';
import Amenities from '../components/Amenities/Amenities.jsx';
import About from '../components/About/About.jsx';
import Gallery from '../components/Gallery/Gallery.jsx';
// import Testimonials from '../components/Testimonials/Testimonials.jsx';
import Booking from '../components/Booking/Booking.jsx';
import Contact from '../components/Contact/Contact.jsx';
import Footer from '../components/Footer/Footer.jsx';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Rooms />
        {/* <OutdoorSeating /> */}
        <Amenities />
        <About />
        <Gallery />
        {/* <Testimonials /> */}
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
