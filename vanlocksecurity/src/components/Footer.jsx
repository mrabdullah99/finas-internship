// Footer.jsx

const COMPANY_LINKS = [
  "About us",
  "Privacy policy",
  "Delivery Policy",
  "Refund Policy",
  "Payment Terms",
  "Contact us",
  "Terms of Use",
  "Cancelation Policy",
  "FAQs",
  "Process",
];

const CITIES = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Multan",
  "Peshawar",
  "Gujranwala",
  "Faisalabad",
  "Sargodha",
  "Bahawalpur",
  "Quetta",
  "Wah Cantt",
  "Hyderabad",
];

const HOSPITALS = [
  "Doctors Hospital",
  "Hameed Latif Hospital",
  "National Hospital",
  "Fatima Memorial Hospital",
  "Omar Hospital & Cardiac Centre",
  "Ali Medical Centre",
  "Shifa International Hospital",
  "Quaid-e-Azam International Hospital",
  "Advanced International Hospital",
  "Maroof International Hospital",
  "South City Hospital",
  "Dr. Ziauddin Hospital (North Nazimabad)",
  "Park Lane Hospital",
  "National Medical Centre",
  "Liaquat National Hospital & Medical College",
];

const LAB_TESTS = [
  "MRI in Lahore",
  "X-RAY in Lahore",
  "CT Scan in Lahore",
  "Mammography in Lahore",
  "Ultrasound in Lahore",
];

const MORE_LINKS = [
  "Health Blog",
  "Forum",
  "For Doctors",
  "Pharmacy",
  "Labs",
  "Lab Tests",
  "Get Fit with oladoc",
];

const SOCIAL_LINKS = [
  { label: "𝕏", bg: "#000", border: "1px solid #444", title: "X / Twitter" },
  { label: "f", bg: "#1877f2", title: "Facebook" },
  {
    label: "📷",
    bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    title: "Instagram",
  },
  { label: "▶", bg: "#ff0000", title: "YouTube" },
  { label: "✉", bg: "#555", title: "Email" },
  { label: "in", bg: "#0077b5", title: "LinkedIn" },
  { label: "♪", bg: "#010101", border: "1px solid #444", title: "TikTok" },
];

const TRUST_ITEMS = [
  {
    icon: "✔️",
    bg: "#f5a623",
    title: "PMDC Verified Doctors",
    sub: "Authentic & updated information",
  },
  {
    icon: "🎧",
    bg: "#555",
    title: "Reliable Customer Support",
    sub: "7 days a week",
  },
  {
    icon: "🔒",
    bg: "#3a7bd5",
    title: "Secure Online Payment",
    sub: "Secure checkout using SSL Certificate",
  },
];

function FooterLink({ href = "#", children }) {
  return (
    <li className="mb-2.5">
      <a
        href={href}
        className="text-[#aaa] text-xs hover:text-[#f5a623] transition-colors"
      >
        {children}
      </a>
    </li>
  );
}

function AppBadge({ icon, small, big }) {
  return (
    <a
      href="#"
      className="flex items-center gap-3 bg-[#111] border border-[#444] hover:border-[#f5a623] rounded-lg px-4 py-2.5 mb-2.5 w-fit transition-colors"
    >
      <span className="text-xl">{icon}</span>
      <span className="flex flex-col">
        <span className="text-[9px] text-[#aaa] tracking-wide uppercase">
          {small}
        </span>
        <span className="text-[13px] text-white font-semibold">{big}</span>
      </span>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#1e1e1e] text-[#ccc] text-sm">
      {/* Main Grid */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand + Company */}
        <div>
          <div className="text-2xl font-bold mb-4">
            <span className="text-[#f5a623]">ola</span>
            <span className="text-white">doc</span>
          </div>
          <p className="text-[#aaa] text-xs leading-relaxed mb-6">
            Book appointments with the best Doctors and Specialists such as
            Gynecologists, Skin Specialists, Child Specialists, Surgeons, etc.
            Avail test services such as MRI, CT scan, Ultrasound, X-Ray, etc.
            and Online Doctor Video Consultations all across Pakistan
            conveniently.
          </p>
          <h4 className="text-white text-[13px] font-bold mb-3">Company</h4>
          <ul className="list-none">
            {COMPANY_LINKS.map((link) => (
              <FooterLink key={link}>{link}</FooterLink>
            ))}
          </ul>
        </div>

        {/* Col 2: Major Cities */}
        <div>
          <h4 className="text-white text-[14px] font-bold mb-3">
            Major Cities
          </h4>
          <ul className="list-none">
            {CITIES.map((city) => (
              <FooterLink key={city}>{city}</FooterLink>
            ))}
          </ul>
        </div>

        {/* Col 3: Top Hospitals */}
        <div>
          <h4 className="text-white text-[14px] font-bold mb-3">
            Top Hospitals
          </h4>
          <ul className="list-none">
            {HOSPITALS.map((hospital) => (
              <FooterLink key={hospital}>{hospital}</FooterLink>
            ))}
          </ul>
        </div>

        {/* Col 4: Lab Tests + More + App Badges */}
        <div>
          <h4 className="text-white text-[14px] font-bold mb-3">Lab Test</h4>
          <ul className="list-none mb-4">
            {LAB_TESTS.map((test) => (
              <FooterLink key={test}>{test}</FooterLink>
            ))}
          </ul>

          <h4 className="text-white text-[14px] font-bold mb-3">More</h4>
          <ul className="list-none mb-5">
            {MORE_LINKS.map((item) => (
              <FooterLink key={item}>{item}</FooterLink>
            ))}
          </ul>

          <p className="text-white text-[13px] font-bold mb-3">
            Get the oladoc App
          </p>
          <AppBadge icon="🍎" small="Download on the" big="App Store" />
          <AppBadge icon="▶️" small="GET IT ON" big="Google Play" />
        </div>
      </div>

      {/* Trust Bar */}
      <div className="border-t border-[#333] px-6 sm:px-10 py-6 max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">
        {TRUST_ITEMS.map(({ icon, bg, title, sub }) => (
          <div key={title} className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-base flex-shrink-0"
              style={{ background: bg }}
            >
              {icon}
            </div>
            <div>
              <p className="text-white text-[13px] font-bold">{title}</p>
              <p className="text-[#aaa] text-[11.5px]">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-[#333] px-6 sm:px-10 py-4 max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-[#777] text-[11.5px]">
            Copyright © 2015 - 2026 - All Rights Reserved.
          </p>
          <p className="text-[#777] text-[11.5px]">
            Reproduction of material from any oladoc.com pages without
            permission is strictly prohibited.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="text-[#aaa] text-xs mr-1">Connect with us</span>
          {SOCIAL_LINKS.map(({ label, bg, border, title }) => (
            <a
              key={title}
              href="#"
              title={title}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold hover:scale-110 transition-transform"
              style={{ background: bg, border: border || "none" }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
