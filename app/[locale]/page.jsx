import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Pricing from '@/components/Pricing';
import Amenities from '@/components/Amenities';
import HorseSection from '@/components/HorseSection';
import AreaActivities from '@/components/AreaActivities';
import InfoSection from '@/components/InfoSection';
import Location from '@/components/Location';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default async function HomePage({ params }) {
  const { locale } = await params;
  return (
    <>
      <Navbar locale={locale} />
      <Hero locale={locale} />
      <About locale={locale} />
      <Amenities locale={locale} />
      <Gallery locale={locale} />
      <Pricing locale={locale} />
      <Contact locale={locale} />
      <HorseSection locale={locale} />
      <AreaActivities locale={locale} />
      <InfoSection locale={locale} />
      <Location locale={locale} />
      <Footer locale={locale} />
    </>
  );
}
