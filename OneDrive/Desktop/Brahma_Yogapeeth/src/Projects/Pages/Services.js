import React, { useState } from "react";
import { services } from "../Config/Data";
import BookNowButton from "../Components/BookNowButton";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Services = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 4;            // ek baar me 4 cards
  const total = services.length;
  const safeTotal = Math.max(total, 1);
  const lastStart = Math.max(total - cardsToShow, 0);

  const nextSlide = () => {
    setCurrentIndex((i) => (i >= lastStart ? 0 : i + 1)); // clean loop
  };

  const prevSlide = () => {
    setCurrentIndex((i) => (i <= 0 ? lastStart : i - 1)); // clean loop
  };

  // Track (inner flex) ka width aur translate — % are relative to track width
  const trackWidth = `${(safeTotal / cardsToShow) * 100}%`;
  const translateX = `translateX(-${(currentIndex * 100) / safeTotal}%)`;

  return (
    <div className="relative w-full py-10 bg-white">
      {/* Heading */}
      <div className="text-center mb-8">
        <p className="text-lg font-semibold text-pink-600 uppercase">Our Services</p>
        <h2 className="text-3xl font-bold">All classes are listed here</h2>
      </div>

      {/* Slider */}
      <div className="relative flex items-center justify-center">
        {/* Left Button */}
        <button
          onClick={prevSlide}
          className="absolute left-4 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-pink-100 transition"
          aria-label="Previous"
        >
          <FaChevronLeft className="text-pink-700 text-xl" />
        </button>

        {/* Cards Wrapper */}
        <div className="overflow-hidden w-[90%]">
          <div
            className="flex flex-nowrap gap-6 transition-transform duration-700 ease-in-out"
            style={{ width: trackWidth, transform: translateX }}
          >
            {services.map((it, index) => (
              <div
                key={index}
                className="flex-shrink-0"
                style={{ flex: `0 0 ${100 / safeTotal}%` }} // per-item width
              >
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden flex flex-col h-full">
                  {/* Image (no crop) */}
                  <div className="w-full h-56 md:h-64 bg-gray-100 flex items-center justify-center">
                    <img
                      src={it.Img}
                      alt={it.title}
                      className="w-full h-full object-contain" // 👈 no cropping
                      loading="lazy"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <h3 className="text-lg font-semibold mb-2 text-gray-800">{it.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{it.desc}</p>
                    <BookNowButton className="bg-pink-700 text-white py-2 px-4 rounded-full hover:bg-pink-800 transition w-fit">
                       {it?.btn || "Join Class"}</BookNowButton>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Button */}
        <button
          onClick={nextSlide}
          className="absolute right-4 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-pink-100 transition"
          aria-label="Next"
        >
          <FaChevronRight className="text-pink-700 text-xl" />
        </button>
      </div>
    </div>
  );
};

export default Services;
