
import AboutSection from "../components/about/AboutSection";
import WhyChooseUs from "../components/whyChooseUs/WhyChooseUs";
import HeroSection from "../components/hero/HeroSection";
import FeaturedProperties from "../components/sections/featured-properties/FeaturedProperties";
import PropertyCategories from "../components/sections/property-categories/PropertyCategories";
import SignatureProjects from "../components/signatureProjects/SignatureProjects";
import OurServices from "../components/services/OurServices";
import ChairmanMessage from "../components/chairmanMessage/ChairmanMessage";

import { heroSlides, heroStats } from "../data/heroSlides";
import ProjectShowcase3D from "../components/showcase3D/ProjectShowcase3D";
import ClientTestimonials from "../components/testimonials/ClientTestimonials";
import NewsEvents from "../components/newsEvents/NewsEvents";
import FinalPropertyCta from "../components/propertyInquiry/FinalPropertyCta";
import NewsletterSubscription from "../components/newsletter/NewsletterSubscription";
import Footer from "../components/footer/Footer";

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
     <OurServices/>
     <ChairmanMessage/>
     <ClientTestimonials/>
     <NewsEvents/>
     <FinalPropertyCta/>
     <NewsletterSubscription/>
     <Footer/>
    </main>
  );
}

export default Home;
