import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import { FaTimes, FaBars, FaPhoneAlt, FaMapMarkerAlt, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import "../Styles/Navbar.css";
import logo from "../Images/Capture.png";

const Navbar = () => {
  const [icon, seticon] = useState(false);
  const [hideTopBar, setHideTopBar] = useState(false); // ⬅️ NEW
  const lastYRef = useRef(0);                           // ⬅️ NEW

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Smart hide: scroll down -> hide, scroll up -> show
    lastYRef.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastYRef.current;

      if (goingDown && y > 10) {
        setHideTopBar(true);
      } else {
        setHideTopBar(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToBookNow = () => {
    seticon(false);
    navigate("/BookNowForm");
  };

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      {/* Top Bar */}
      {location.pathname === "/" && (
        <div
          className={[
            "bg-white border-b px-6 flex items-center justify-between text-sm text-gray-700",
            // Smooth collapse without leaving a blank gap:
            "overflow-hidden transition-all duration-300 ease-out",
            hideTopBar ? "max-h-0 py-0 opacity-0" : "max-h-16 py-2 opacity-100",
          ].join(" ")}
        >
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-purple-700" />
              <span>Parmarth Street, Ram Jhula, Rishikesh</span>
            </div>
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-purple-700" />
              <span>+91 9368979367</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-gray-600">
            <a href="https://www.instagram.com/brahma_yogapeeth?igsh=MW42bWlxMzJsMmtzZg%3D%3D&utm_source=qr">
              <FaInstagram className="cursor-pointer hover:text-purple-700" />
            </a>
            <FaYoutube className="cursor-pointer hover:text-red-600" />
            <a href="https://wa.me/919368979367">
              <FaWhatsapp className="cursor-pointer hover:text-green-600" />
            </a>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <div className="bg-white shadow flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} className="h-12 w-12" alt="Logo" />
          <span className="font-bold text-lg text-purple-800">BRAHMA YOGAPEETH</span>
        </div>

        {/* Links */}
        <ul
          className={`md:flex md:items-center md:gap-6 font-medium text-gray-700 ${
            icon ? "block" : "hidden"
          }`}
        >
         <li><Link to="/" onClick={() => seticon(false)}>Home</Link></li>
          <li>
         <HashLink smooth to="/#services" onClick={() => seticon(false)}>
          Services
          </HashLink>
          </li>
        <HashLink smooth to="/#about">About</HashLink>
        <HashLink smooth to="/#why">Why Choose Us</HashLink>
        <HashLink smooth to="/#OurVision">OurVision</HashLink>
        <HashLink smooth to="/#contact">Contacts</HashLink>
        <HashLink smooth to="/#news">News</HashLink>

        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <button
            onClick={goToBookNow}
            className="bg-purple-900 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            Apply Today
          </button>
        </div>

        {/* Mobile menu icon */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={() => seticon(!icon)}>
          {!icon ? <FaBars /> : <FaTimes />}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
