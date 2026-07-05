import React from "react";
import service1 from "../assets/images/Servie-1.jpg";
import service2 from "../assets/images/Service_2.jpg";
import service3 from "../assets/images/Service_3.jpg";
import service4 from "../assets/images/Service_4.jpg";
import ServicesCard from "./ServicesCard";

/**
 * Renders the Van Lock Services gallery section.
 * Includes a semantic section wrapper, descriptive header, and a flex container of service item cards.
 */
const Services = () => {
  const servicesList = [
    { image: service1, title: "Van Dead Locks" },
    { image: service2, title: "Van Hook Locks" },
    { image: service3, title: "Van Slam Locks" },
    { image: service4, title: "Van Statement Locks" },
  ];

  return (
    <section className="flex flex-col items-center justify-center text-center mt-20 gap-5 w-full px-4">
      {/* Component Title and Headers */}
      <header className="flex flex-col gap-3">
        <h2 className="text-primary capitalize text-[14px] font-onest">
          OUR SERVICES
        </h2>
        <h1 className="font-onest text-[40px] font-semibold">
          Our Van Lock Services
        </h1>
        <p className="max-w-156 text-[18px] font-manrope">
          Van Lock London offers smart, reliable security systems tailored
          specifically for commercial and personal vans.
        </p>
      </header>

      {/* Services Grid List */}
      <div className="mt-4 flex flex-col md:flex-row gap-3 md:gap-5 w-full max-w-300">
        {servicesList.map((service, index) => (
          <ServicesCard key={index} {...service} />
        ))}
      </div>

      <button className="bg-primary h-12 w-53 rounded-sm text-white mt-10">
        View All Services
      </button>
    </section>
  );
};

export default Services;