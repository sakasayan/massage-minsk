import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ResultsSection from "@/components/ResultsSection";
// import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import ServicePopup from "@/components/ServicePopup";
import GalleryPopup from "@/components/GalleryPopup";

const Index = () => {
  const [selectedService, setSelectedService] = useState<{
    title: string;
    description: string;
    duration: string;
    price: string;
  } | null>(null);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const handleServiceClick = (service: typeof selectedService) => {
    setSelectedService(service);
    setServiceOpen(true);
  };

  const handleBookClick = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <HeroSection onBookClick={handleBookClick} />
      <ServicesSection onServiceClick={handleServiceClick} />
      <AboutSection />
      <ResultsSection onOpenGallery={() => setGalleryOpen(true)} />
      {/* <TestimonialsSection /> */}
      <ContactSection />
      <ServicePopup open={serviceOpen} onOpenChange={setServiceOpen} service={selectedService} />
      <GalleryPopup open={galleryOpen} onOpenChange={setGalleryOpen} />
    </main>
  );
};

export default Index;