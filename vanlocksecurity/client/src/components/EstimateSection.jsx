import React from "react";
import bg from "../assets/images/hero-bg.jpg";

/**
 * Renders the promotional estimate background with full overlay gradients.
 */
const EstimateBackground = () => (
  <>
    <img
      src={bg}
      alt="Estimate Section Background Graphic"
      className="absolute inset-0 h-full w-full object-cover"
    />

    <div className="absolute inset-0 bg-linear-to-r from-primary/95 via-[#123a5f]/85 to-black/90"></div>
  </>
);

/**
 * Renders CTA heading, subheaders, and the quote calculator action button.
 */
const EstimateCTA = () => (
  <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center gap-8 px-4 py-10 text-center sm:px-6 md:flex-row md:justify-between md:px-10 md:text-left">
    <div className="text-white">
      <h2 className="mb-3 font-onest text-[12px] uppercase tracking-[3px] sm:text-[14px]">
        Estimate for your project
      </h2>

      <h1 className="font-onest text-3xl font-semibold leading-tight sm:text-4xl md:text-[40px]">
        Ready to get an Estimate
        <br className="hidden sm:block" />
        for your Project?
      </h1>
    </div>

    <button className="h-12 w-40 rounded-md bg-primary font-onest text-[16px] text-white transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700">
      Get a Quote
    </button>
  </div>
);

/**
 * Call-to-action banner promoting project estimates.
 * Wraps visual backing and user actions inside a semantic section tag.
 */
const EstimateSection = () => {
  return (
    <section className="relative min-h-[350px] w-full overflow-hidden md:h-86">
      <EstimateBackground />
      <EstimateCTA />
    </section>
  );
};

export default EstimateSection;
