import React from "react";
import img1 from "../assets/images/inspiration.png";
import img2 from "../assets/images/real-estate-innovation.png";
import img3 from "../assets/images/van-1-1.png";
import img4 from "../assets/images/van-3.png";
import img5 from "../assets/images/cyber-security.png";
import img6 from "../assets/images/completed-task.png";
import img7 from "../assets/images/friends.png";
import img8 from "../assets/images/support.png";

/**
 * Renders an individual product feature/benefit card.
 * 
 * @param {Object} props
 * @param {string} props.title - The bold title heading.
 * @param {string} props.description - The detail paragraph content explaining the benefit.
 * @param {string} props.img - Icon graphic source URI.
 */
const FeatureCard = ({ title, description, img }) => (
  <div className="bg-background rounded-2xl px-6 pt-8 pb-8 flex flex-col items-center text-center">
    {/* Icon Graphic Container */}
    <div className="mb-5 text-gray-800">
      <img src={img} className="w-12 h-12" alt="" />
    </div>

    {/* Feature Typography Header */}
    <h3 className="text-[17px] font-semibold mb-3 font-sans">
      {title}
    </h3>

    {/* Feature Descriptive Paragraph */}
    <p className="text-[#303030] text-[15px] leading-relaxed font-manrope">
      {description}
    </p>
  </div>
);

/**
 * Value proposition section highlighting key advantages of choosing VanLock.
 * Organizes feature blocks into dynamic FeatureCard components in a grid structure.
 */
const WhyChooseUs = () => {
  const features = [
    {
      img: img4,
      title: "Specialists in Van Lock Security",
      description: "Our expertise lies solely in van security lock systems, leaving no room for distractions.",
      bold: true,
    },
    {
      img: img1,
      title: "Custom Solutions for All Van Types",
      description: "Whether it's one van or a fleet, we offer customised security van lock solutions to meet your exact needs Whether you drive around Ilford, Dagenham, or across London.",
      bold: false,
    },
    {
      img: img2,
      title: "Cutting-Edge Technology",
      description: "Our advanced Vanlock security systems offer smart tracking, real-time alerts, and remote monitoring.",
      bold: false,
    },
    {
      img: img5,
      title: "Professional-Grade Components",
      description: "We use only high-quality, durable components designed specifically for van security locks.",
      bold: false,
    },
    {
      img: img3,
      title: "Designed for Mobile Businesses",
      description: "Our deep knowledge of mobile operations makes us a go-to for Central London Vanlock security and beyond.",
      bold: true,
    },
    {
      img: img7,
      title: "User-Friendly Systems",
      description: "Intuitive and easy to use, our Vanlock security systems integrate seamlessly into your daily routine.",
      bold: false,
    },
    {
      img: img6,
      title: "End-to-End Service",
      description: "From expert installation to ongoing support, VanLock is trusted for reliable Vanlock security in Central London.",
      bold: false,
    },
    {
      img: img8,
      title: "Your Trusted Partner in Security",
      description: "VanLock works closely with customers to deliver reliable security Vanlock solutions that provide 24/7 peace of mind.",
      bold: false,
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-4">
      {/* Header and Intro Title */}
      <header className="text-center mb-12">
        <p className="text-primary font-semibold text-[13px] tracking-[0.15em] uppercase font-onest mb-3">
          Why Choose Us?
        </p>
        <h2 className="text-[40px] font-extrabold text-gray-900 leading-tight font-onest">
          Secure, Track & Protect
          <br />
          Bring It All Together
        </h2>
      </header>

      {/* Responsive Benefits Grid */}
      <div className="max-w-300 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((feature, i) => (
          <FeatureCard key={i} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;