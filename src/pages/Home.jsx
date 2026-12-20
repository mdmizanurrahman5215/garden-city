
import AboutSection from "../components/about/AboutSection";
import WhyChooseUs from "../components/whyChooseUs/WhyChooseUs";
import HeroSection from "../components/hero/HeroSection";
import FeaturedProperties from "../components/sections/featured-properties/FeaturedProperties";
import PropertyCategories from "../components/sections/property-categories/PropertyCategories";
import SignatureProjects from "../components/signatureProjects/SignatureProjects";

import { heroSlides, heroStats } from "../data/heroSlides";
import ProjectShowcase3D from "../components/showcase3D/ProjectShowcase3D";

function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection
        slides={heroSlides}
        stats={heroStats}
        autoplayDelay={5500}
        showStats
        showControls
        showPagination
        showScrollIndicator
      />
     <FeaturedProperties/>
     <PropertyCategories/>
     <AboutSection/>
     <WhyChooseUs/>
     <SignatureProjects/>
     <ProjectShowcase3D/>
    </main>
  );
}

export default Home;
