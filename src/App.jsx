import React from "react";
import Navbar from "./component/Navbar";
import Hero from "./component/HeroSection";
import AboutSection from "./component/AboutSection";
import ContentSection from "./component/ContentSection";
import ContactSection from "./component/ContactSection";

function App() {
  return (
    <div className="bg-[#050505] text-white pt-24">
      <Navbar />
      <Hero />
      <AboutSection />
      <ContentSection />
      <ContactSection />
    </div>
  );
}

export default App;