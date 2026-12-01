import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Pricing from '@/components/Pricing';
import Amenities from '@/components/Amenities';
import HorseSection from '@/components/HorseSection';
import AreaActivities from '@/components/AreaActivities';
import InfoSection from '@/components/InfoSection';
import Reviews from '@/components/Reviews';
// import Booking from '@/components/Booking'; // TODO: riattivare quando il calendario sarà pronto (~4 mesi)
import Location from '@/components/Location';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Pricing />
      <Amenities />
      <HorseSection />
      <AreaActivities />
      <InfoSection />
      <Reviews />
      {/* <Booking /> — disabilitato in attesa del calendario di prenotazione */}
      <Location />
      <Contact />
      <Footer />
    </>
  );
}
