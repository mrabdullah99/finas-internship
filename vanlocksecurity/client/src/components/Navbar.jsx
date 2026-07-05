import React, { useState } from "react";
import logo from "../assets/images/logo.png";
import { ArrowRight, Menu, X } from "lucide-react";

/**
 * Responsive logo component
 */
const NavLogo = () => (
  <div className="flex items-center">
    <img
      src={logo}
      alt="VanLock Security Logo"
      className="h-10 sm:h-12 md:h-14 w-auto object-contain"
    />
  </div>
);

/**
 * Desktop navigation links
 */
const NavLinks = ({ items }) => (
  <div className="hidden lg:flex gap-8 font-manrope items-center justify-center">
    {items.map((item, index) => (
      <a
        key={index}
        href=""
        className="cursor-pointer hover:text-primary transition-colors duration-300 font-light"
      >
        {item}
      </a>
    ))}
  </div>
);

/**
 * CTA Button
 */
const NavButton = () => (
  <button className="hidden md:flex bg-primary font-semibold h-11 px-6 rounded-sm gap-2 items-center justify-center font-sans text-[15px] hover:bg-blue-600 transition-colors">
    Get a Quote <ArrowRight size={18} />
  </button>
);

/**
 * Mobile menu
 */
const MobileMenu = ({ items, isOpen, setIsOpen }) => (
  <div
    className={`fixed top-0 right-0 h-screen w-[75%] bg-[#1e1e1e] text-white z-50 transform transition-transform duration-300 ${
      isOpen ? "translate-x-0" : "translate-x-full"
    }`}
  >
    <div className="flex justify-end p-6">
      <X
        size={30}
        className="cursor-pointer"
        onClick={() => setIsOpen(false)}
      />
    </div>

    <div className="flex flex-col gap-8 px-8 mt-10 font-manrope text-lg">
      {items.map((item, index) => (
        <a
          key={index}
          href=""
          className="hover:text-primary transition-colors"
          onClick={() => setIsOpen(false)}
        >
          {item}
        </a>
      ))}

      <button className="bg-primary mt-4 h-12 rounded-sm flex items-center justify-center gap-2">
        Get a Quote <ArrowRight size={18} />
      </button>
    </div>
  </div>
);

/**
 * Main Navbar Component
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    "Home",
    "About Us",
    "Choose Your Van",
    "Our Services",
    "Fleets",
    "Contact",
  ];

  return (
    <>
      <nav className="absolute top-0 left-0 w-full border-b border-b-gray-500 z-40 text-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-10 py-4">
          <NavLogo />

          <NavLinks items={navItems} />

          <div className="flex items-center gap-4">
            <NavButton />

            {/* Hamburger Menu */}
            <Menu
              size={30}
              className="lg:hidden cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          </div>
        </div>
      </nav>
      <MobileMenu items={navItems} isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default Navbar;
