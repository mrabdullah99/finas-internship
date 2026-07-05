import React from "react";
import member1 from "../assets/images/testimonial-member1.jpg";
import member2 from "../assets/images/testimonial-member2.jpg";
import member3 from "../assets/images/testimonial-member3.jpg";

/**
 * Renders an individual customer review card with star metrics and avatar tags.
 * 
 * @param {Object} props
 * @param {string} props.text - The testimonial testimonial message text.
 * @param {string} props.name - Customer's display name.
 * @param {string} props.location - Customer's geographical location.
 * @param {string} props.avatar - Customer's avatar photo asset.
 */
const TestimonialCard = ({ text, name, location, avatar }) => (
  <article className="flex flex-col justify-between bg-white rounded-xl p-7.5">
    {/* 5-Star Rating Metric Indicator */}
    <div className="flex gap-1 mb-5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="#2e7ab5"
          style={{ width: "22px", height: "22px" }}
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>

    {/* Quote text block */}
    <p className="flex-1 mb-7 text-[17px] font-sans text-[#303030] font-light">
      {text}
    </p>

    {/* Customer Author Metadata */}
    <footer className="flex items-center gap-4">
      <img
        src={avatar}
        alt={`${name} Avatar`}
        className="w-17.5 h-17.5 rounded-[50%] object-cover shrink-0"
      />
      <div>
        <p className="font-sans font-semibold text-[18px]">{name}</p>
        <p className="font-manrope text-[13px] text-[#303030]">{location}</p>
      </div>
    </footer>
  </article>
);

/**
 * Social proof customer testimonial gallery section.
 * Aggregates client reviews in a responsive grid using modular TestimonialCard components.
 */
const TestimonialsSection = () => {
  const testimonials = [
    {
      text: "VanLock transformed the way we secure our vans. Their team was prompt, professional, and the system works flawlessly. Highly recommended.",
      name: "Daniel Morris",
      location: "West Yorkshire",
      avatar: member1,
    },
    {
      text: "Reliable service from start to finish. The GPS tracking and smart lock system gave us peace of mind. VanLock truly understands van owners' needs.",
      name: "Karen Doyle",
      location: "Surrey",
      avatar: member2,
    },
    {
      text: "Excellent experience with VanLock. Installation was quick, and support is always responsive. Our vans feel safer than ever. Very satisfied with their service",
      name: "Stephen Patel",
      location: "Greater Manchester",
      avatar: member3,
    },
  ];

  return (
    <section className="w-full py-20 px-6 md:px-1 lg:px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Testimonials Header */}
        <header>
          <p className="text-center font-semibold tracking-widest uppercase mb-3 text-primary text-[16px] font-onest">
            Testimonials
          </p>
          <h2 className="text-center font-semibold mb-14 text-[40px] font-onest">
            Why Van Owners Trust VanLock
          </h2>
        </header>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;