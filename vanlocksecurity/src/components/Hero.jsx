// Hero.jsx
import { useState } from "react";
import DoctorImg from "../assets/DoctorImg.png";

export default function Hero() {
  const [location, setLocation] = useState("Karachi");
  const [search, setSearch] = useState("");

  return (
    <div className="w-full px-4 sm:px-6 md:px-10 flex justify-center mt-5">
      <section
        className="relative overflow-hidden w-full max-w-5xl rounded-3xl px-6"
        style={{
          background:
            "linear-gradient(135deg, #8b4a2b 0%, #5b2d8e 45%, #1a1a6e 100%)",
          minHeight: "380px",
        }}
      >
        <div className="flex flex-col lg:flex-row items-center justify-between py-10 lg:py-16 gap-8">
          {/* Left: Text + Search */}
          <div className="flex-1 z-10 w-full">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
              Find and Book the{" "}
              <span className="text-orange-400">Best Doctors</span> near you
            </h1>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-8">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              50M+ patients served
            </div>

            {/* Search Bar */}
            <div className="flex items-center bg-white rounded-lg overflow-hidden shadow-lg w-full max-w-2xl">
              {/* Location Input */}
              <div className="flex items-center px-3 border-r border-gray-200 min-w-[130px] sm:min-w-[160px]">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="py-3 text-gray-700 text-sm outline-none w-full"
                  placeholder="City"
                />
                <button className="flex items-center gap-1 text-[#1a1a6e] text-xs font-semibold whitespace-nowrap ml-1 hover:text-orange-500 transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="3" strokeWidth="2" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 2a10 10 0 100 20A10 10 0 0012 2z"
                    />
                  </svg>
                  Detect
                </button>
              </div>

              {/* Search Input */}
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Doctors, Hospital, Conditions"
                className="flex-1 px-4 py-3 text-gray-500 text-sm outline-none min-w-0"
              />

              {/* Search Button */}
              <button className="bg-orange-400 hover:bg-orange-500 text-white font-semibold px-4 sm:px-6 py-3 transition-colors text-sm whitespace-nowrap">
                Search
              </button>
            </div>
          </div>

          {/* Right: Doctor Image */}
          <div className="hidden lg:flex flex-shrink-0 items-end justify-end w-64 h-64">
            <img
              src={DoctorImg}
              alt="Doctor"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
