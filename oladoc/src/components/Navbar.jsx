// Navbar.jsx
import React, { useState } from "react";

const NAV_LINKS = [
  { label: "Doctors", hasDropdown: true },
  { label: "Hospitals", hasDropdown: true },
  { label: "Labs and Diagnostics", hasDropdown: true },
  { label: "Surgeries", hasDropdown: false },
  { label: "Health Blog", hasDropdown: false },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center text-2xl font-bold ">
          <span className="text-orange-500">ola</span>
          <span className="text-[#1a1a6e]">doc</span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-700 font-medium">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              className="flex items-center gap-1 hover:text-[#1a1a6e]"
            >
              {link.label}
              {link.hasDropdown && (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="border border-orange-400 text-orange-500 font-semibold text-sm px-4 py-2 rounded-md hover:bg-orange-50 transition-colors">
            Join as Doctor
          </button>
          <button className="bg-[#1a1a6e] text-white font-semibold text-sm px-4 py-2 rounded-md hover:opacity-90 transition-opacity">
            LogIn / SignUp
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              className="flex items-center justify-between text-sm text-gray-700 font-medium py-2 border-b border-gray-50 hover:text-[#1a1a6e] transition-colors"
            >
              {link.label}
              {link.hasDropdown && (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              )}
            </button>
          ))}
          <div className="flex flex-col gap-2 pt-2">
            <button className="border border-orange-400 text-orange-500 font-semibold text-sm px-4 py-2 rounded-md hover:bg-orange-50 transition-colors">
              Join as Doctor
            </button>
            <button className="bg-[#1a1a6e] text-white font-semibold text-sm px-4 py-2 rounded-md hover:opacity-90 transition-opacity">
              LogIn / SignUp
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
