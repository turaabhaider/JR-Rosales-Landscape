import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import GallerySection from "./components/GallerySection";
import WhyChooseUs from "./components/WhyChooseUs";
import ServiceAreasSection from "./components/ServiceAreasSection";
import ReviewsSection from "./components/ReviewsSection";
import EstimateSection from "./components/EstimateSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F0] text-[#252B27]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <WhyChooseUs />
        <ServiceAreasSection />
        <ReviewsSection />
        <EstimateSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;