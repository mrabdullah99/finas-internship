import React from "react";
import vivaro from "../assets/images/Vauxhall-Vivaro-2019-d190905d.png";
import transporter from "../assets/images/Volkswagen-Transporter-T6.1-2020-ba857b93.jpeg";
import transit2014 from "../assets/images/Ford-Transit-2014-4f8f4bfd.png";
import custom2012 from "../assets/images/Ford-Custom-2012-f35420ff.png";
import renault from "../assets/images/Renault_Trafic_2014-b95f8e55.jpeg";
import custom2023 from "../assets/images/Ford-Custom-2023-c50c1e6a.png";
import talento from "../assets/images/Fiat-Talento-2014-178e3cb6.png";
import relay from "../assets/images/Citoren_Relay_002-bb0aaa07.jpeg";

const VanCard = ({ brand, model, img }) => (
  <div className="bg-white rounded-xl overflow-hidden flex flex-col items-center pt-6 pb-7 px-4 cursor-pointer hover:shadow-md transition-shadow duration-200">
    <div className="w-full h-40 flex items-center justify-center mb-5">
      <img
        src={img}
        alt={`${brand} ${model}`}
        className="w-full h-full object-contain"
      />
    </div>

    <div className="text-center">
      <p className="text-gray-900 text-[18px] sm:text-[20px] font-sans">
        {brand}
      </p>
      <p className="text-gray-500 text-[11px] sm:text-[12px] mt-1">{model}</p>
    </div>
  </div>
);

const PopularVans = () => {
  const vans = [
    { brand: "Vauxhall", model: "Vivaro 2019", img: vivaro },
    { brand: "Volkswagen", model: "Transporter T6.1 2020", img: transporter },
    { brand: "Ford", model: "Transit 2014", img: transit2014 },
    { brand: "Ford", model: "Custom 2012–2023", img: custom2012 },
    { brand: "Renault", model: "Trafic 2014", img: renault },
    { brand: "Ford", model: "Custom 2023>", img: custom2023 },
    { brand: "Talento", model: "2014>", img: talento },
    { brand: "Relay", model: "2006>", img: relay },
  ];

  return (
    <section className="w-full bg-background py-10 sm:py-14 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-10">
          <div>
            <p className="text-primary text-[12px] sm:text-[14px] tracking-[0.15em] uppercase font-onest mb-3">
              Choose Your Van
            </p>

            <h2 className="text-[26px] sm:text-[34px] lg:text-[40px] font-semibold text-gray-900 leading-tight font-onest max-w-2xl">
              Security Solutions for Popular Vans
            </h2>
          </div>

          <div className="w-full lg:w-auto">
            <a
              href="#"
              className="inline-flex w-full lg:w-auto justify-center items-center gap-2 bg-primary text-white font-semibold text-[14px] sm:text-[15px] px-5 sm:px-6 py-3 sm:py-4 rounded-lg hover:bg-[#1a6faa] transition-colors duration-200"
            >
              View All Vans
              <span className="text-[16px] sm:text-[18px]">→</span>
            </a>
          </div>
        </header>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {vans.map((van, i) => (
            <VanCard key={i} {...van} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularVans;
