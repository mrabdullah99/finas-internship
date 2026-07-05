import React from "react";

/**
 * Renders the brand representation block in the footer.
 * Includes company logo, descriptive pitch, and social media icon anchor links.
 */
const FooterBrand = () => (
  <div className="flex flex-col gap-5 md:pr-6">
    <a href="https://vanlocksecurity.co.uk/">
      <img
        src="https://vanlocksecurity.co.uk/wp-content/uploads/2025/01/Artboard-new-logo.png"
        alt="VanLock Security Logo"
        style={{ width: "180px", height: "auto" }}
      />
    </a>
    <p
      style={{
        color: "#c8c8c8",
        fontSize: "15px",
        lineHeight: "1.7",
        marginTop: "4px",
      }}
    >
      We are specialists in advanced van security solutions. Our systems inspire
      confidence.
    </p>

    {/* Social Links Row */}
    <div className="flex items-center gap-3 mt-1">
      {/* Facebook Link */}
      <a
        href="https://www.facebook.com/profile.php?viewas=100000686899395&id=61576853046703"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "6px",
          border: "1.5px solid #555",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "15px",
          textDecoration: "none",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      </a>

      {/* Instagram Link */}
      <a
        href="https://www.instagram.com/vanlocksecurity"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "6px",
          border: "1.5px solid #555",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "15px",
          textDecoration: "none",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.851s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.014 7.052.072 5.197.157 3.355.673 2.014 2.014.673 3.355.157 5.197.072 7.052.014 8.332 0 8.741 0 12c0 3.259.014 3.668.072 4.948.085 1.855.601 3.697 1.942 5.038 1.341 1.341 3.183 1.857 5.038 1.942C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.855-.085 3.697-.601 5.038-1.942 1.341-1.341 1.857-3.183 1.942-5.038C23.986 15.668 24 15.259 24 12s-.014-3.668-.072-4.948c-.085-1.855-.601-3.697-1.942-5.038C20.645.673 18.803.157 16.948.072 15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      </a>

      {/* LinkedIn Link */}
      <a
        href="https://www.linkedin.com/company/vanlock-security"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "6px",
          border: "1.5px solid #555",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "15px",
          textDecoration: "none",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
    </div>
  </div>
);

/**
 * Reusable navigation column for lists of footer hyperlinks.
 *
 * @param {Object} props
 * @param {string} props.title - The header label of the link group.
 * @param {Array<{label: string, href: string}>} props.links - Array of link entities.
 */
const FooterNavColumn = ({ title, links }) => (
  <div className="flex flex-col gap-4">
    <h4
      style={{
        color: "#ffffff",
        fontSize: "18px",
        fontWeight: "600",
        marginBottom: "8px",
      }}
    >
      {title}
    </h4>
    <ul className="flex flex-col gap-3">
      {links.map((link) => (
        <li key={link.label} className="flex items-center gap-2">
          <span
            style={{
              color: "#3b9dd4",
              fontSize: "13px",
              fontWeight: "700",
            }}
          >
            ›
          </span>
          <a
            href={link.href}
            style={{
              color: "#c8c8c8",
              fontSize: "15px",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#3b9dd4")}
            onMouseLeave={(e) => (e.target.style.color = "#c8c8c8")}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

/**
 * Renders the brand contact credentials (phone, email, physical coordinates) with layout icons.
 */
const FooterContact = () => (
  <div className="flex flex-col gap-4">
    <h4
      style={{
        color: "#ffffff",
        fontSize: "18px",
        fontWeight: "600",
        marginBottom: "8px",
      }}
    >
      Contact Details
    </h4>
    <ul className="flex flex-col gap-5">
      {/* Phone Number Anchor */}
      <li className="flex items-center gap-3">
        <span style={{ color: "#c8c8c8", flexShrink: 0 }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25z"
            />
          </svg>
        </span>
        <a
          href="tel:07367674000"
          style={{
            color: "#c8c8c8",
            fontSize: "15px",
            textDecoration: "none",
          }}
        >
          07367674000
        </a>
      </li>

      {/* Email Inbox Anchor */}
      <li className="flex items-center gap-3">
        <span style={{ color: "#c8c8c8", flexShrink: 0 }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        </span>
        <a
          href="mailto:info@vanlocksecurity.co.uk"
          style={{
            color: "#c8c8c8",
            fontSize: "15px",
            textDecoration: "none",
          }}
        >
          info@vanlocksecurity.co.uk
        </a>
      </li>

      {/* Location Map Marker */}
      <li className="flex items-start gap-3">
        <span style={{ color: "#c8c8c8", flexShrink: 0, marginTop: "2px" }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0z"
            />
          </svg>
        </span>
        <span
          style={{
            color: "#c8c8c8",
            fontSize: "15px",
            lineHeight: "1.6",
          }}
        >
          Van lock security 594 green lane , Ilford
        </span>
      </li>
    </ul>
  </div>
);

/**
 * Bottom copyright bar showing licensing metrics and designer links.
 */
const FooterCopyright = () => (
  <div
    style={{ backgroundColor: "#3b9dd4" }}
    className="w-full py-4 px-6 text-center"
  >
    <p style={{ color: "#ffffff", fontSize: "15px", margin: 0 }}>
      Copyright © 2026VanLock Security | Designed by{" "}
      <a
        href="https://firnas.tech/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "#ffffff",
          fontWeight: "700",
          textDecoration: "underline",
        }}
      >
        Firnas.tech
      </a>{" "}
      | All Rights Reserved
    </p>
  </div>
);

/**
 * Core site-wide Footer element.
 * Arranges structural links, credentials, logos, and copyrights inside a semantic <footer>.
 */
const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "https://vanlocksecurity.co.uk/" },
    { label: "About Us", href: "https://vanlocksecurity.co.uk/about-us/" },
    { label: "Fleets", href: "https://vanlocksecurity.co.uk/fleets/" },
    { label: "Contact", href: "https://vanlocksecurity.co.uk/contact/" },
  ];

  const services = [
    {
      label: "Van Dead Locks",
      href: "https://vanlocksecurity.co.uk/our-services/van-dead-locks/",
    },
    {
      label: "Van Hook Locks",
      href: "https://vanlocksecurity.co.uk/our-services/van-hook-locks/",
    },
    {
      label: "Van Slam Locks",
      href: "https://vanlocksecurity.co.uk/our-services/van-slam-locks/",
    },
    {
      label: "Van Statement Lock",
      href: "https://vanlocksecurity.co.uk/our-services/van-statement-lock/",
    },
    {
      label: "Replacement Lock For Ford",
      href: "https://vanlocksecurity.co.uk/our-services/replacement-lock-for-ford/",
    },
    {
      label: "Repair Plate Or External Shield",
      href: "https://vanlocksecurity.co.uk/our-services/repair-plate-or-external-shield/",
    },
    {
      label: "Air Vent Installation",
      href: "https://vanlocksecurity.co.uk/our-services/air-vent-installation/",
    },
  ];

  return (
    <footer className="w-full" style={{ fontFamily: "sans-serif" }}>
      {/* Main footer body panel */}
      <div
        style={{ backgroundColor: "#2d2d2d" }}
        className="w-full px-8 pt-16 pb-12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
          <FooterBrand />
          <FooterNavColumn title="Quick Links" links={quickLinks} />
          <FooterNavColumn title="Our Services" links={services} />
          <FooterContact />
        </div>
      </div>

      <FooterCopyright />
    </footer>
  );
};

export default Footer;
