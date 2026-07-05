import React from "react";

/**
 * Renders an individual operational process workflow step card.
 *
 * @param {Object} props
 * @param {string} props.number - The sequence number of the step (e.g. "01.").
 * @param {string} props.title - Step title text.
 * @param {string} props.description - Step instructional details copy.
 */
const StepCard = ({ number, title, description }) => (
  <div className="bg-background rounded-2xl px-7 pt-9 pb-10 flex flex-col items-center text-center">
    {/* Sequence Number Label */}
    <span className="text-primary text-[30px] font-semibold font-sans leading-none mb-5">
      {number}
    </span>

    {/* Step Title Header */}
    <h3 className="text-black text-[16px] leading-snug font-sans mb-3 font-semibold">
      {title}
    </h3>

    {/* Step Instruction Paragraph */}
    <p className="text-[#303030] text-[16px] leading-relaxed font-manrope">
      {description}
    </p>
  </div>
);

/**
 * Service onboarding process workflow explanation.
 * Maps sequential milestones to StepCard subcomponents arranged in a responsive grid.
 */
const HowItWorks = () => {
  const steps = [
    {
      number: "01.",
      title: "Register a Free Consultation",
      description:
        "Quality support and suggest the most appropriate solutions for your van.",
      titleBold: true,
    },
    {
      number: "02.",
      title: "Choose What Works for You.",
      description:
        "Choose a complete range of secure brands such as deadlocks, hook locks, slam locks, alarms and trackers. We will assist you in selecting the right combination that is suitable for your van and ensures you feel safe at any time, day, or night.",
      titleBold: false,
    },
    {
      number: "03.",
      title: "Professional Installation",
      description:
        "Our mobile installation division goes out to you at home, at work, and on-site. Fitters are fast, well trained and fully certified, so all fittings are completed to the highest standard.",
      titleBold: true,
    },
    {
      number: "04.",
      title: "Ongoing Support",
      description:
        "We have a presence even after installation. Do you require repairs, enhancements, or guidance? VanLock is available to provide lifelong support and maintain peace of mind.",
      titleBold: false,
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-6 mb-20">
      <div className="max-w-300 mx-auto">
        {/* Onboarding Header */}
        <header className="text-center mb-12">
          <h2 className="text-[40px] font-bold font-onest mb-4">
            How It Works
          </h2>
          <p className="text-[#303030] text-[16px] font-manrope leading-relaxed max-w-170 mx-auto">
            Van protection at VanLock is easy, smooth, and stress-free. Seeking
            protection of a single van, or a fleet of several ones, our workflow
            is tailored towards your convenience.
          </p>
        </header>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => (
            <StepCard key={i} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
