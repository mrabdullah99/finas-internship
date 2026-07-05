import React from "react";

/**
 * Renders an individual service item card.
 * Uses a semantic article element and absolute layout positioning for overlay layering.
 * 
 * @param {Object} props
 * @param {string} props.title - The display label/name of the service.
 * @param {string} props.image - The URL path to the display asset image.
 */
const ServicesCard = ({ title, image }) => {
  return (
    <article className="relative flex-1 h-85 w-full rounded-md overflow-hidden">
      {/* Background Mask Overlay */}
      <div className="absolute z-10 bg-black/40 inset-0 rounded-md"></div>

      {/* Service Illustration Asset */}
      <img
        src={image}
        className="absolute inset-0 w-full h-full object-cover rounded-md"
        alt={`${title} Illustration`}
      />

      {/* Service Label Text */}
      <h1 className="absolute z-20 bottom-5 text-[17px] font-onest ml-3 text-white font-bold">
        {title}
      </h1>
    </article>
  );
};

export default ServicesCard;