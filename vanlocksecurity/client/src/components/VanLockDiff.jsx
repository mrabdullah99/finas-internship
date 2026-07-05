import React from "react";
import img from "../assets/images/polic.webp";

/**
 * Renders an individual differentiator point entry.
 * 
 * @param {Object} props
 * @param {string} props.title - The distinct selling point title.
 * @param {string} props.description - Detailed explanation.
 */
const DifferencePoint = ({ title, description }) => (
  <div>
    <h3 className="text-[15.5px] font-bold text-gray-900 font-onest mb-[5px]">
      {title}
    </h3>
    <p className="text-gray-600 text-[14.5px] font-sans leading-relaxed">
      {description}
    </p>
  </div>
);

/**
 * Differentiator presentation showcasing specific technical and service differences.
 * Uses a double column layout with differentiator bullet points on the left and a team photo on the right.
 */
const VanLockDiff = () => {
  const points = [
    {
      title: "No Generic Solutions – Just Customised Solutions",
      description: "Risks vary in every van. To this end, we conduct detailed evaluations to suggest the appropriate products, including slam locks and GPS trackers.",
    },
    {
      title: "Install with Your Convenience",
      description: "You will not need to come up and see us since we are a certified mobile service, and therefore the service will be brought to you where you want.",
    },
    {
      title: "Round-the-Clock Monitoring and Real-Time Alert",
      description: "Our connected systems provide protection when you're not present. You receive an immediate call on your phone in case strange activity is spotted.",
    },
    {
      title: "Easy Upgrades and Repairs",
      description: "Is there a need to change your Van Lock Security system or repair damages due to wear? We're just a call away — fast response, zero stress.",
    },
  ];

  return (
    <section className="w-full bg-background py-20 px-6">
      <div className="max-w-300 mx-auto flex flex-col lg:flex-row items-center gap-14">
        {/* Left Column: Differentiators */}
        <div className="flex-1 min-w-0">
          <header>
            <h2 className="text-[42px] font-extrabold text-gray-900 font-onest leading-tight mb-10">
              The Van Lock Difference
            </h2>
          </header>

          <div className="flex flex-col gap-7">
            {points.map((point, i) => (
              <DifferencePoint key={i} {...point} />
            ))}
          </div>
        </div>

        {/* Right Column: Graphic Visual */}
        <div className="shrink-0 w-full lg:w-145">
          <img
            src={img}
            alt="VanLock security technical field operations team"
            className="w-full h-130 object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default VanLockDiff;