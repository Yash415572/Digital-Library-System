import React from "react";
// Import styles for specific classes not covered by Tailwind
import "../Styles/Footer.css";
import logo from '../Images/Capture.png'
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaYoutube,      
    FaWhatsapp,     
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
} from "react-icons/fa";

// Placeholder for your logo image
const LogoPlaceholder = () => (
    <div className="text-white text-center">
        {/* Replace this div with your actual <img> tag for the logo */}
        <div className="w-24 h-24 mx-auto mb-4 relative">
        <img src={logo} alt="Logo" className="rounded-full w-full h-full object-contain" />
       
      
        </div>
        <h1 className="text-xl font-serif mt-2">BRAHMA <span className="font-bold">YOGAPEETH</span></h1>
        <p className="text-xs italic text-gray-400">GO WITH THE FLOW</p>
    </div>
);

const Footer = () => {
    return (
        // The main footer container
        <div className="second__part pt-12 pb-8 bg-gray-900 text-gray-400">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">

                {/* 1. Left Hand Side - Logo & Description & SOCIAL MEDIA BUTTONS */}
                <div className="partsOfFooter">
                    <LogoPlaceholder />
                    <p className="LogoPara mt-4 text-sm leading-relaxed">
                        At the heart of Rishikesh, India, Brahma Yogapeeth stands as a beacon for genuine yogic wisdom. We specialize in bringing the authentic, profound teachings of yoga to life, offering a transformative journey that empowers you to embody the practice in every moment, on the mat and in the world.
                    </p>

                    {/* Social Media Buttons - YouTube and WhatsApp added */}
                    <div className="mt-6 flex space-x-3">
                        <a
                            href="https://facebook.com" // Replace with actual links
                            aria-label="Facebook"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-green-500 text-white transition-colors duration-300"
                        >
                            <FaFacebookF />
                        </a>
                        <a
                            href="https://twitter.com" // Replace with actual links
                            aria-label="Twitter"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-green-500 text-white transition-colors duration-300"
                        >
                            <FaTwitter />
                        </a>
                        <a
                            href="https://www.instagram.com/brahma_yogapeeth?igsh=MW42bWlxMzJsMmtzZg%3D%3D&utm_source=qr" // Replace with actual links
                            aria-label="Instagram"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-green-500 text-white transition-colors duration-300"
                        >
                            <FaInstagram />
                        </a>
                        <a
                            href="https://youtube.com" // Replace with actual YouTube channel link
                            aria-label="YouTube"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-red-600 text-white transition-colors duration-300"
                        >
                            <FaYoutube />
                        </a>
                        <a
                            href="https://wa.me/919368979367" // Replace with actual WhatsApp link (using the number from Contact Us)
                            aria-label="WhatsApp"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-green-500 text-white transition-colors duration-300"
                        >
                            <FaWhatsapp />
                        </a>
                    </div>
                </div>

                {/* 2. Quick Links (Routable) */}
                <div className="partsOfFooter">
                    <h3 className="text-white font-bold text-lg mb-4 border-b border-gray-700 pb-2">Quick Links</h3>
                    <nav className="flex flex-col space-y-2 text-sm">
                        {/* Use <a> tags for actual routing. Replace '#' with your actual paths. */}
                        <a href="/" className="hover:text-green-500 transition-colors">Home</a>
                        <a href="#about" className="hover:text-green-500 transition-colors">About Us</a>
                        <a href="#Chooseus" className="hover:text-green-500 transition-colors">Choose Us</a>
                        <a href="#services" className="hover:text-green-500 transition-colors">Services</a>
                        <a href="#OurVision" className="hover:text-green-500 transition-colors">OurVision</a>
                        <a href="/Gallery" className="hover:text-green-500 transition-colors">Gallery</a>
                        <a href="#contact" className="hover:text-green-500 transition-colors">Contact Us</a>
                    </nav>
                </div>

                {/* 3. Contact Us */}
                <div className="partsOfFooter">
                    <h3 className="text-white font-bold text-lg mb-4 border-b border-gray-700 pb-2">Contact Us</h3>

                    {/* Location 1 */}
                    <p className="getPara flex items-start mb-4 text-sm">
                        <FaMapMarkerAlt className="getIcons mt-1 mr-3 text-green-500 flex-shrink-0" />
                        <a href="https://maps.app.goo.gl/robYtvopoK2oxbav7" className="hover:text-green-500 transition-colors">Jonk Gao Ram Jhula Rishikesh Uttarakhand </a>
                    </p>

                    {/* Location 2 (Optional, based on image) */}
                    <p className="getPara flex items-start mb-4 text-sm">
                        <FaMapMarkerAlt className="getIcons mt-1 mr-3 text-green-500 flex-shrink-0" />
                        <a href="https://maps.app.goo.gl/hAR3MRLZr33Werzi8" className="hover:text-green-500 transition-colors">Ubud, Bali - Spiritual and Cultural Center</a>
                    </p>

                    {/* Phone */}
                    <p className="getPara flex items-center mb-4 text-sm">
                        <FaPhone className="getIcons mr-3 text-green-500 flex-shrink-0" />
                        <a href="tel:+919368979367" className="hover:text-green-500 transition-colors">+91 9368979367 </a>
                    </p>

                    {/* Email */}
                    <p className="getPara flex items-center text-sm">
                        <FaEnvelope className="getIcons mr-3 text-green-500 flex-shrink-0" />
                        <a href="mailto:brahmayogapeeth.india@gmail.com" className="hover:text-green-500 transition-colors">brahmayogapeeth.india@gmail.com</a>
                    </p>
                </div>
            </div>

            {/* Copyright Section */}
            <div className="w-full mt-10 border-t border-gray-700 pt-4 bg-transparent text-center text-sm text-gray-500">
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} Brahma Yogapeeth. All Rights Reserved.
                </p>
            </div>
        </div>
    );
};
export default Footer;