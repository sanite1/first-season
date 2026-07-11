import Hero from '../components/home/Hero'
import AboutSection from '../components/home/AboutSection'
import RoomsTeaser from '../components/home/RoomsTeaser'
import AmenitiesSection from '../components/home/AmenitiesSection'
import GallerySection from '../components/home/GallerySection'
import ContactSection from '../components/home/ContactSection'

/** Landing page with all home sections per the design; About/Amenities/Gallery/Contact are anchor targets. */
export default function HomePage() {
  return (
    <div className="animate-fade">
      <Hero />
      <AboutSection />
      <RoomsTeaser />
      <AmenitiesSection />
      <GallerySection />
      <ContactSection />
    </div>
  )
}
