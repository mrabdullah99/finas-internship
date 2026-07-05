import React from "react";
import Hero from "../components/Hero";
import Services from "../components/Services";
import AboutSection from "../components/AboutSection";
import MissionSection from "../components/MissionSection";
import Footer from "../components/Footer";
import TestimonialsSection from "../components/TestimonialsSection";
import WhyChooseUs from "../components/WhyChooseUs";
import EstimateSection from "../components/EstimateSection";
import PopularVans from "../components/PopularVans";
import HowItWorks from "../components/HowItWorks";
import VanLockDiff from "../components/VanLockDiff";
import ContactUs from "../components/ContactUs";

/**
 * Main application homepage component.
 * Arranges all page sections inside a semantic HTML5 <main> wrapper.
 */
const Home = () => {
  return (
    <main>
      <Hero />
      <Services />
      <AboutSection />
      <MissionSection />
      <EstimateSection />
      <PopularVans />
      <WhyChooseUs />
      <TestimonialsSection />
      <HowItWorks />
      <VanLockDiff />
      <ContactUs />
      <Footer />
    </main>
  );
};

export default Home;