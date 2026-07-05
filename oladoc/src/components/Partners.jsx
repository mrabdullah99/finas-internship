// Partners.jsx
// Infinite scrolling partner logo marquee

import { useState } from "react";

const ROW1_PARTNERS = [
  { name: "Mobilink Bank", domain: "mobilinkbank.pk" },
  { name: "Bank Alfalah", domain: "bankalfalah.com" },
  { name: "Samba Bank", domain: "sambabank.com.pk" },
  { name: "Total", domain: "totalenergies.com" },
  { name: "Shell", domain: "shell.com" },
  { name: "HBL", domain: "hbl.com" },
  { name: "TCS", domain: "tcscourier.com" },
  { name: "inDrive", domain: "indrive.com" },
  { name: "Zong", domain: "zong.com.pk" },
  { name: "Jazz", domain: "jazz.com.pk" },
  { name: "Ufone", domain: "ufone.com" },
  { name: "Faysal Bank", domain: "faysalbank.com" },
  { name: "Easypaisa", domain: "easypaisa.com.pk" },
  { name: "Jubilee Life", domain: "jubileelife.com" },
  { name: "LUMS", domain: "lums.edu.pk" },
  { name: "IGI Insurance", domain: "igi.com.pk" },
];

const ROW2_PARTNERS = [
  { name: "HBL", domain: "hbl.com" },
  { name: "TCS", domain: "tcscourier.com" },
  { name: "Shell", domain: "shell.com" },
  { name: "inDrive", domain: "indrive.com" },
  { name: "Nestlé", domain: "nestle.com" },
  { name: "GSK", domain: "gsk.com" },
  { name: "PTCL", domain: "ptcl.com.pk" },
  { name: "Zong", domain: "zong.com.pk" },
  { name: "Alfalah Insurance", domain: "alfalahinsurance.com" },
  { name: "Jubilee Life", domain: "jubileelife.com" },
  { name: "Ufone", domain: "ufone.com" },
  { name: "Faysal Bank", domain: "faysalbank.com" },
  { name: "Easypaisa", domain: "easypaisa.com.pk" },
  { name: "LUMS", domain: "lums.edu.pk" },
  { name: "IGI Insurance", domain: "igi.com.pk" },
  { name: "Jazz", domain: "jazz.com.pk" },
];

function LogoCell({ partner }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex-shrink-0 w-40 sm:w-48 h-24 sm:h-28 border border-gray-200 flex items-center justify-center px-4 py-3 bg-white">
      {!imgFailed ? (
        <img
          src={`https://logo.clearbit.com/${partner.domain}`}
          alt={partner.name}
          onError={() => setImgFailed(true)}
          className="max-w-[110px] max-h-[55px] object-contain grayscale-[20%] hover:grayscale-0 transition-all"
        />
      ) : (
        <span className="text-sm font-bold text-gray-500 text-center leading-tight">
          {partner.name}
        </span>
      )}
    </div>
  );
}

function MarqueeRow({ partners, reverse = false, speed = "28s" }) {
  const doubled = [...partners, ...partners];

  return (
    <div className="w-full overflow-hidden relative">
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      <div
        className="flex w-max"
        style={{
          animation: `marquee ${speed} linear infinite ${reverse ? "reverse" : "normal"}`,
        }}
      >
        {doubled.map((partner, i) => (
          <LogoCell key={`${partner.name}-${i}`} partner={partner} />
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="bg-white py-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10 px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Our Esteemed Partners
        </h2>
        <p className="text-gray-500 text-sm mb-7">
          Avail Exclusive partnership benefits for your brand, clients and
          employees.
        </p>
        <button
          className="text-white font-bold px-8 py-4 rounded-lg text-sm"
          style={{ background: "#1a237e" }}
        >
          Partner with oladoc
        </button>
      </div>

      {/* Marquee Rows */}
      <div className="flex flex-col gap-0">
        <MarqueeRow partners={ROW1_PARTNERS} speed="28s" />
        <MarqueeRow partners={ROW2_PARTNERS} speed="22s" reverse />
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
