import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import Hero1 from "../Images/Acomandation.jpg"
import Hero2 from "../Images/Vegiterian.jpg"
import Hero3 from "../Images/BaliClient.jpg"
import Vibe from "../Images/Acco.jpg"
import Vegiterian from "../Images/Vegiterian.jpg"
import Accommodation from "../Images/Acomandation.jpg"
import ContactImg from "../Images/BaliBanner.jpg"



const Bali = () => {
    // --- State for Navigation ---
    const [currentPage, setCurrentPage] = useState('home');
    const navigate = useNavigate();

    // Function to switch to the Contact page
    const navigateToContact = () => {
        setCurrentPage('contact');
        window.scrollTo(0, 0); // Scroll to top on navigation
    };

    // --- Retreat Data (Extracted from PDF) ---
    const retreatData = {
        title: "Bali Yoga Retreat",
        tagline: "Purify Your Body, Reconnect with Your Energy, and Experience True Peace.",
        hosts: "Barbara & Shiva",
        dates: "20th to 30th April 2026 (10 Days)",
        location: "Ubud, Bali - Spiritual and Cultural Center",
        locationDetails: "Quiet place surrounded by rice fields and nature, 15 minutes on foot from Ubud Market.",
        yogaClasses: [
            "Hatha",
            "Ashtanga Vinyasa",
            "Pranayama",
            "Anatomy/Alignment",
            "Meditation",
            "Sanskrit Mantra Chanting",
            "Shatkarma"
        ],
        amenities: [
            { icon: '🧘‍♀️', name: 'Yogashala' },
            { icon: '🏊', name: 'Swimming Pool' },
            { icon: '🛋️', 'name': 'Relaxation Areas' },
            { icon: '🍳', name: 'Communal Kitchen' }
        ],
        activities: [
            "Ceremonies",
            "Ubud Palace Visit",
            "Tirta Empul Temple Visit",
            "Fire Dance Performance",
            "Massage & Wellness",
            "Sunrise Walks",
            "Free relaxing time for shopping/massage"
        ],
        food: {
            description: "Vegetarian (Breakfast, Lunch & Dinner Included)",
            options: "Vegan and/or Gluten-Free options available."
        },
        transportation: {
            details: "Round-trip taxi from Denpasar Airport (DPS) to Ubud included. All local taxis for activities are also covered in the price."
        },
        contact: {
            name: "Shiv Kumar Singh",
            phone: "+91-9368979367",
            email: "brahmayogapeeth.india@gmail.com"
        }
    };

    // --- Helper Component for Section Titles ---
    const SectionTitle = ({ children }) => (
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#7e8c45] mb-6 border-b-4 border-[#7e8c45] pb-2 inline-block font-serif tracking-tight">
            {children}
        </h2>
    );

    // --- Image Carousel Component for Hero Section ---
    const ImageCarousel = () => {
        const heroImages = [
            {Img: Hero1,}, 
            {Img: Hero2,}, 
            {Img: Hero3,}  
        ];
        
        const [currentImageIndex, setCurrentImageIndex] = useState(0);

        useEffect(() => {
            // Auto-slide every 4000 milliseconds (4 seconds)
            const interval = setInterval(() => {
                setCurrentImageIndex((prevIndex) => 
                    (prevIndex + 1) % heroImages.length
                );
            }, 4000);

            return () => clearInterval(interval); // Cleanup on component unmount
        }, [heroImages.length]);

        const currentImage = heroImages[currentImageIndex];

        return (
            <header 
                className="relative bg-cover bg-center h-[70vh] flex items-center justify-center p-4 shadow-xl transition-all duration-1000 ease-in-out"
                style={{
                    backgroundImage: `url('${currentImage}')`, 
                    backgroundColor: '#86a378'
                }}
            >
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-black opacity-30"></div>
                
                {/* Title Card */}
                <div className="relative z-10 text-center bg-white bg-opacity-90 p-8 md:p-12 rounded-xl shadow-2xl max-w-4xl border-t-8 border-[#7e8c45]">
                    <p className="text-lg md:text-xl text-[#7e8c45] font-semibold mb-2">
                        Retreat Journey
                    </p>
                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight font-serif">
                        {retreatData.title}
                    </h1>
                    <p className="text-xl md:text-2xl mt-4 text-gray-600 italic">
                        {retreatData.dates}
                    </p>
                    <p className="mt-2 text-md text-gray-500">
                        Hosted by: {retreatData.hosts}
                    </p>
                </div>
            </header>
        );
    };
    
    // --- Contact/Booking Page Component ---
    const ContactPage = () => (
        <div className="min-h-screen bg-[#f7f6f3]">
            <div className="bg-[#e8e9e1] py-16 md:py-24 px-4 text-center shadow-lg">
                <h1 className="text-5xl md:text-6xl font-black text-[#4a5a2e] mb-4 font-serif">
                    Book Your Transformation
                </h1>
                <p className="text-xl text-gray-700 max-w-2xl mx-auto">
                    We are excited to welcome you! Please fill out the form below or contact us directly.
                </p>
            </div>
            
            <div className="max-w-6xl mx-auto p-4 py-12 grid md:grid-cols-2 gap-12">
                
                {/* Image & Direct Contact Info */}
                <div>
                    {/* Image Placeholder for Contact Page */}
                       <div 
                                className="relative h-64 mb-6 rounded-xl overflow-hidden shadow-2xl border-t-4 border-[#7e8c45] bg-gray-300 flex items-center justify-center text-gray-600 font-bold"
                                style={{ 
                                    // ACCOMMODATION IMAGE HERE
                                    backgroundImage: `url(${ContactImg})`,
                                    backgroundSize: "cover",       // poora div cover karega
                                    backgroundPosition: "center",  // image center align hogi
                                    backgroundRepeat: "no-repeat"  // repeat nahi hogi
                                }}
                            >
                                {/* Agar aap URL nahi daalte hain, toh yeh text dikhega */}
                                <span className=""></span>
                            </div>
                    
                    <h3 className="text-3xl font-bold text-[#4a5a2e] mb-4">Direct Contact</h3>
                    <div className="space-y-3">
                        <p className="flex items-center text-lg text-gray-700">
                            <span className="text-2xl mr-3 text-[#7e8c45]">📞</span>
                            Phone: {retreatData.contact.phone}
                        </p>
                        <p className="flex items-center text-lg text-gray-700">
                            <span className="text-2xl mr-3 text-[#7e8c45]">📧</span>
                            Email: {retreatData.contact.email}
                        </p>
                    </div>
                    <p className="text-md text-gray-500 italic mt-4">
                        Contact Shiv Kumar Singh directly for availability, payment details, and special requests.
                    </p>
                    
                    <button onClick={() => setCurrentPage('home')} className="mt-8 px-6 py-2 border-2 border-[#7e8c45] text-[#7e8c45] rounded-full hover:bg-[#7e8c45] hover:text-white transition duration-300 font-semibold">
                        ← Retreat Go Back To Previous Page
                    </button>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-xl shadow-2xl border-b-4 border-[#4a5a2e]">
                    <h2 className="text-3xl font-bold text-[#4a5a2e] mb-6">Send Us a Quick Inquiry</h2>
                    <form className="space-y-4">
                        <input type="text" placeholder="Your Name" required className="w-full p-3 rounded-lg border-2 border-gray-300 focus:border-[#7e8c45] outline-none transition shadow-sm" />
                        <input type="email" placeholder="Your Email" required className="w-full p-3 rounded-lg border-2 border-gray-300 focus:border-[#7e8c45] outline-none transition shadow-sm" />
                        <textarea placeholder="Tell us about your interest (e.g., Private room, Dietary needs, Questions)" rows="4" className="w-full p-3 rounded-lg border-2 border-gray-300 focus:border-[#7e8c45] outline-none transition shadow-sm"></textarea>
                        <button type="submit" className="w-full py-3 bg-[#7e8c45] text-white font-bold rounded-lg text-lg hover:bg-[#6c7b3d] transition duration-300 shadow-xl">
                            Submit Booking Inquiry
                        </button>
                    </form>
                </div>
            </div>
            
            {/* Footer */}
            <footer className="bg-gray-800 text-white p-6 text-center mt-12">
                <p className="text-sm">&copy; {new Date().getFullYear()} {retreatData.title}.</p>
            </footer>
        </div>
    );

    // --- Conditional Rendering ---
    if (currentPage === 'contact') {
        return <ContactPage />;
    }

    // --- Home Page Rendering (Existing Content) ---
    return (
        <div className="min-h-screen bg-[#f7f6f3] text-gray-800 font-sans antialiased">
            {}
            <ImageCarousel />

            {/* Introduction Section */}
            <section id="intro" className="py-16 md:py-24 px-4 text-center bg-white">
                <div className="max-w-4xl mx-auto">
                    <SectionTitle>Welcome to Ubud</SectionTitle>
                    <p className="text-xl md:text-2xl text-gray-600 mb-6">
                        {retreatData.tagline}
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Nestled in the heart of Ubud, Bali's spiritual and cultural center, this sacred setting offers the perfect environment to deepen your practice, nourish your soul, and embrace a journey of inner transformation, all while learning the traditional way of yoga.
                    </p>
                    
                    {/* Updated button section with navigation */}
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 mt-8">
                        <button 
                            onClick={navigateToContact} 
                            className="px-8 py-3 border-2 border-[#7e8c45] text-[#7e8c45] font-bold rounded-full text-lg hover:bg-[#7e8c45] hover:text-white transition duration-300 shadow-lg hover:shadow-xl"
                        >
                            Now Book a Slot (BOOK NOW)
                        </button>
                        {/* PDF Download Link: Use the file name as a placeholder for the URL and download attribute */}
                        <a 
                            href="/BALI - retreat.pdf" // USER: Kripya is path ko apne hosting environment ke anusaar update karein!
                            download="BALI - retreat.pdf" 
                            className="inline-block w-full sm:w-auto"
                        >
                            {/* FIX APPLIED: Removed w-full from button, it was causing it to take 100% width and push the element below (on mobile, it still takes full width because the parent 'a' tag has w-full until sm: breakpoint) */}
                            <button className="px-8 py-3 border-2 border-[#7e8c45] text-[#7e8c45] font-bold rounded-full text-lg hover:bg-[#7e8c45] hover:text-white transition duration-300 shadow-lg hover:shadow-xl">
                                For More Information(PDF DOWNLOAD)
                            </button>
                        </a>
                    </div>
                </div>
            </section>

            {/* Program Section */}
            <section id="program" className="py-16 md:py-24 px-4 bg-[#e8e9e1]">
                <div className="max-w-6xl mx-auto">
                    <SectionTitle>10-Day Program Highlights</SectionTitle>
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Yoga Classes */}
                        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
                            <h3 className="text-2xl font-bold text-[#4a5a2e] mb-4 flex items-center">
                                <span className="text-3xl mr-3">✨</span> Yoga Classes
                            </h3>
                            <ul className="space-y-3 text-lg text-gray-700">
                                {retreatData.yogaClasses.map((item, index) => (
                                    <li key={index} className="flex items-start">
                                        <span className="text-[#7e8c45] font-bold mr-2 mt-1">✓</span> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Activities */}
                        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
                            <h3 className="text-2xl font-bold text-[#4a5a2e] mb-4 flex items-center">
                                <span className="text-3xl mr-3">🏞️</span> Outside Activities & Wellness
                            </h3>
                            <ul className="space-y-3 text-lg text-gray-700">
                                {retreatData.activities.map((item, index) => (
                                    <li key={index} className="flex items-start">
                                        <span className="text-[#7e8c45] font-bold mr-2 mt-1">✓</span> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    {/* PROGRAM VIBE IMAGE SPACE: Added visual element for the overall program vibe */}
                    <div className="mt-12">
                        <div 
                            className="w-full h-48 md:h-64 bg-gray-300 rounded-xl shadow-2xl border-t-4 border-[#7e8c45] flex items-center justify-center text-gray-600 font-bold bg-cover bg-center"
                            style={{ 
                                // PROGRAM VIBE IMAGE HERE
                                backgroundImage: `url(${Vibe})`,
                            }}
                        >
                           {/* Agar aap URL nahi daalte hain, toh yeh text dikhega */}
                           <span className=""></span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Location & Amenities Section */}
            <section id="location-amenities" className="py-16 md:py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <SectionTitle>Location & Facilities</SectionTitle>
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Location */}
                        <div>
                            <h3 className="text-2xl font-bold text-[#4a5a2e] mb-4">
                                Retreat Location
                            </h3>
                            <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                Your sanctuary is located in a truly sacred setting in Ubud, Bali.
                                {retreatData.locationDetails}
                            </p>
                            <div className="flex items-center text-gray-600">
                                <span className="text-2xl mr-2">📍</span>
                                <span className="font-semibold">{retreatData.location}</span>
                            </div>
                        </div>

                        {/* Amenities */}
                        <div className="grid grid-cols-2 gap-4">
                            {retreatData.amenities.map((item, index) => (
                                <div key={index} className="flex flex-col items-center justify-center p-6 bg-[#f7f6f3] rounded-xl shadow-md text-center">
                                    <span className="text-4xl mb-2">{item.icon}</span>
                                    <p className="font-semibold text-lg text-gray-700">{item.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Accommodation & Food Section */}
            <section id="stay-food" className="py-16 md:py-24 px-4 bg-[#e8e9e1]">
                <div className="max-w-6xl mx-auto">
                    <SectionTitle>Stay & Nourishment</SectionTitle>
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Accommodation */}
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <h3 className="text-2xl font-bold text-[#4a5a2e] mb-4 flex items-center">
                                <span className="text-3xl mr-3">🛏️</span> Accommodations
                            </h3>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Choose between comfortable Sharing & Private Rooms, all equipped with a private bathroom to ensure your peace and privacy.
                            </p>
                            {/* ACCOMMODATION ROOM IMAGE SPACE */}
                            <div 
                                className="mt-4 w-full h-48 bg-gray-300 rounded-lg flex items-center justify-center text-gray-600 font-bold bg-cover bg-center"
                                style={{ 
                                    // ACCOMMODATION IMAGE HERE
                                    backgroundImage: `url(${Accommodation})`,
                                }}
                            >
                                {/* Agar aap URL nahi daalte hain, toh yeh text dikhega */}
                                <span className=""></span>
                            </div>
                        </div>

                        {/* Food */}
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <h3 className="text-2xl font-bold text-[#4a5a2e] mb-4 flex items-center">
                                <span className="text-3xl mr-3">🍽️</span> Vegetarian Food
                            </h3>
                            
                            <p className="text-lg font-semibold text-gray-700">
                                {retreatData.food.description}
                            </p>
                            <p className="text-lg text-gray-600 mt-2 italic">
                                Special requests: {retreatData.food.options}
                            </p>
                            <p className="mt-4 text-sm text-gray-500">
                                Fueling your body with conscious, fresh, and delicious meals is a core part of the retreat experience.
                            </p>
                            {/* VEGETARIAN FOOD IMAGE SPACE */}
                            <div 
                                className="mt-4 w-full h-48 bg-gray-300 rounded-lg mb-4 flex items-center justify-center text-gray-600 font-bold bg-cover bg-center"
                                style={{ 
                                    // FOOD IMAGE HERE
                                    backgroundImage: `url(${Vegiterian})`,
                                }}
                            >
                                 {/* Agar aap URL nahi daalte hain, toh yeh text dikhega */}
                                 <span className=""></span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Information & Contact Section */}
            <section id="contact" className="py-16 md:py-24 px-4 text-center bg-white">
                <div className="max-w-4xl mx-auto">
                    <SectionTitle>Important Information</SectionTitle>

                    {/* Transportation */}
                    <div className="mb-8 p-6 bg-[#f7f6f3] rounded-xl shadow-inner border-l-4 border-[#7e8c45]">
                        <h3 className="text-2xl font-bold text-[#4a5a2e] mb-2 flex items-center justify-center">
                            <span className="text-3xl mr-3">✈️</span> Transportation Included
                        </h3>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            {retreatData.transportation.details}
                        </p>
                    </div>

                    {/* Contact */}
                    <h3 className="text-2xl font-bold text-[#4a5a2e] mb-4">
                        Contact Hosts - Barbara & Shiva
                    </h3>
                    <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-8 text-lg">
                        <p className="flex items-center text-gray-700">
                            <span className="text-2xl mr-2 text-[#7e8c45]">📞</span>
                            {retreatData.contact.phone}
                        </p>
                        <p className="flex items-center text-gray-700">
                            <span className="text-2xl mr-2 text-[#7e8c45]">📧</span>
                            {retreatData.contact.email}
                        </p>
                    </div>

                    <button 
                        onClick={navigateToContact} 
                        className="mt-10 px-10 py-4 bg-[#4a5a2e] text-white font-bold rounded-full text-xl hover:bg-[#394524] transition duration-300 shadow-xl"
                    >
                        Begin Your Retreat Journey
                    </button>
                </div>
            </section>
            <button onClick={() => navigate('/')} className="mt-8 px-6 py-2 border-2 border-[#7e8c45] text-[#7e8c45] rounded-full hover:bg-[#7e8c45] hover:text-white transition duration-300 font-semibold">
                        ← Retreat Go Back To Home 
                    </button>

            {/* Footer */}
            <footer className="bg-gray-800 text-white p-6 text-center">
                <p className="text-sm">&copy; {new Date().getFullYear()} {retreatData.title}.2025 Barhmpeethyogapeeth. All rights reserved.</p>
                <p className="text-xs mt-1">Hosted with love by {retreatData.hosts}</p>
            </footer>
        </div>
    );
};

export default Bali;
