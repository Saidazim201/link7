import React from "react";
import Header from "./assets/components/Header";
import TrustedLogos from "./assets/components/TrustedLogos";
import WhatIs from "./assets/components/WhatIs";
import ForCards from "./assets/components/ForCards";
import FeatureRow from "./assets/components/FeatureRow";
import Footer from "./assets/components/Footer";
import HeroSection from "./assets/components/HeroSection";

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Header />
      <main className="overflow-x-hidden">
        <HeroSection/>
        <TrustedLogos />
        <WhatIs />
        <ForCards />
        <FeatureRow />
      </main>
      <Footer />
    </div>
  );
}
