import React from "react";
import aboutImg from "../assets/images/aboutImg.webp";

/**
 * Left-side visual showcase of the About Us block.
 * Wraps the professional van security photo in custom dimensions.
 */
const AboutVisual = () => (
  <div className="w-full md:w-[48%]">
    <div className="rounded-2xl overflow-hidden">
      <img
        src={aboutImg}
        alt="VanLock Security professional standing in front of branded van"
        className="w-full h-125 object-fit rounded-2xl"
      />
    </div>
  </div>
);

/**
 * Right-side text copy block containing headers, description paragraph,
 * external references, and internal page navigation action.
 */
const AboutContent = () => (
  <div className="w-full md:w-[52%] flex flex-col gap-5">
    <p className="text-primary text-sm font-semibold uppercase tracking-widest">
      About Us
    </p>

    <h2 className="text-black text-[40px] max-w-120 font-semibold leading-tight">
      Our Approach to Smart Security
    </h2>

    <p className="text-[#303030] text-[18px] font-manrope">
      A permanent solution to protection requires a combination of strategies,
      which include, among others, innovative locking systems, powerful
      hardware,{" "}
      <a
        href="https://netl.doe.gov/node/5874"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#2e7ab5] underline-offset-2 hover:underline"
      >
        intelligent monitoring
      </a>
      , and frequent maintenance. Van Lock Security in London uses the latest
      technology to protect every vehicle with assurance, and we learn from
      real-world threats.
    </p>

    <div className="mt-2">
      <a
        href="https://vanlocksecurity.co.uk/about-us/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-primary hover:bg-[#1d4f8a] text-white font-semibold text-base px-7 py-4 rounded-md transition-colors duration-200 font-onest text-[15px]"
      >
        Read More
        <span className="text-lg leading-none">→</span>
      </a>
    </div>
  </div>
);

/**
 * Renders the semantic About Us section block.
 * Organizes structural divisions into subcomponents for visual clarity.
 */
const AboutSection = () => {
  return (
    <section className="w-full bg-background py-20 px-6 md:px-8 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        <AboutVisual />
        <AboutContent />
      </div>
    </section>
  );
};

export default AboutSection;
