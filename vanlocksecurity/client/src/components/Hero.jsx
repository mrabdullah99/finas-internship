import React from "react";
import heroBg from "../assets/images/hero-bg.jpg";
import heroVan from "../assets/images/Van-final.png";

/**
 * Responsive hero background
 */
const HeroBackground = () => (
  <div className="absolute inset-0 z-0">
    <img
      src={heroBg}
      className="h-full w-full object-cover"
      alt="Security background theme"
    />

    {/* Dark overlay */}
    <div className="absolute inset-0 bg-black/70"></div>

    {/* Blue polygon */}
    <div className="absolute inset-0 bg-primary [clip-path:polygon(100%_15%,100%_100%,35%_100%)] md:[clip-path:polygon(100%_20%,100%_100%,25%_100%)]"></div>
  </div>
);

/**
 * Hero text content
 */
const HeroContent = () => (
  <div className="text-white w-full lg:w-1/2 px-5 sm:px-8 lg:px-0 text-center lg:text-left">
    <h1 className="font-bold text-4xl sm:text-5xl lg:text-[43px] leading-tight mb-5">
      Safe. Smart. With Van Lock Security,
    </h1>

    <p className="text-base sm:text-lg md:text-xl mb-8 font-manrope font-light leading-relaxed">
      We specialize in advanced{" "}
      <span className="text-primary">Van Lock Security</span> solutions designed
      to safeguard your vehicle, tools, and livelihood. With expertly installed
      locks and anti-theft systems, we keep your van secure—day and night.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 font-onest justify-center lg:justify-start">
      <button className="w-full sm:w-47 h-14 bg-primary text-white rounded cursor-pointer hover:bg-blue-600 transition-colors">
        Get a Quote
      </button>

      <button className="w-full sm:w-47 h-14 bg-white text-[#303030] rounded cursor-pointer hover:bg-gray-100 transition-colors">
        Our Services
      </button>
    </div>
  </div>
);

/**
 * Hero image section
 */
const HeroVisual = () => (
  <div className="w-full lg:w-1/2 flex justify-center lg:justify-end mt-12 lg:mt-0 px-4">
    <img
      src={heroVan}
      className="w-full max-w-[700px] h-auto object-contain"
      alt="Security Van Model"
    />
  </div>
);

/**
 * Main Hero Component
 */
const Hero = () => {
  return (
    <header className="relative min-h-183 w-full flex items-center overflow-hidden py-28 lg:py-0">
      <HeroBackground />

      <div className="px-3 relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <HeroContent />
        <HeroVisual />
      </div>
    </header>
  );
};

export default Hero;
