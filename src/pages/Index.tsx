import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/home/HeroSection';
import WhySection from '@/components/home/WhySection';
import RoomsPreview from '@/components/home/RoomsPreview';
import AmenitiesSection from '@/components/home/AmenitiesSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import GallerySection from '@/components/home/GallerySection';
import MapSection from '@/components/home/MapSection';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <WhySection />
      <RoomsPreview />
      <AmenitiesSection />
      <ReviewsSection />
      <GallerySection />
      <MapSection />
      <Footer />
    </div>
  );
};

export default Index;
