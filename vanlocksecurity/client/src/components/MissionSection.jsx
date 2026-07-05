import React from "react";

/**
 * Reusable card displaying either corporate mission or vision statements.
 * Dynamically styled to retain pixel-perfect alignments from baseline assets.
 *
 * @param {Object} props
 * @param {string} props.title - The title text (e.g., "Our Mission").
 * @param {string} props.description - The main descriptive paragraph copy.
 * @param {string} props.customCardClasses - Layout-specific padding/spacing utility classes.
 * @param {string} props.customTitleClasses - Specific typographic fonts/weight styles.
 * @param {string} props.customTextClasses - Section specific content font family settings.
 */
const MissionCard = ({
  title,
  description,
  customCardClasses,
  customTitleClasses,
  customTextClasses,
}) => (
  <div className={`bg-background rounded-3xl text-center ${customCardClasses}`}>
    <h3 className={`text-[#0d1b2e] text-[24px] mb-5 ${customTitleClasses}`}>
      {title}
    </h3>
    <p
      className={`text-[#3a3f4b] text-[1rem] leading-relaxed ${customTextClasses}`}
    >
      {description}
    </p>
  </div>
);

/**
 * Corporate Mission and Vision informational section.
 * Organizes layout blocks into modular MissionCard subcomponents.
 */
const MissionSection = () => {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[#0d1b2e] text-4xl md:text-[40px] font-onest font-semibold text-center leading-tight mb-14">
          Secure, Track & Protect <br /> Bring It All Together
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission Statement Block */}
          <MissionCard
            title="Our Mission"
            description="VanLock is a company that exclusively works on van security. We make solutions that are exact, reliable, and new. Our solutions work with various vans, so you may protect either one van or your whole fleet. We make sure your vehicle is safe 24/7 using the latest technology and parts that are made for professionals."
            customCardClasses="p-7.5"
            customTitleClasses="font-sans font-semibold"
            customTextClasses="font-manrope"
          />

          {/* Vision Statement Block */}
          <MissionCard
            title="Our Vision"
            description="We know plenty about the demands of mobile businesses, which sets us apart. We work directly with van owners to come up with smart, simple methods that fit right in with their everyday duties. Security Van Lock is the company you can trust for mobile security, from installation to continuous support."
            customCardClasses="px-8 py-12"
            customTitleClasses="font-semibold"
            customTextClasses=""
          />
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
