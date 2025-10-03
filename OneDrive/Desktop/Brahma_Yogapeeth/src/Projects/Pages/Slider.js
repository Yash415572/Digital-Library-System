import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // add this
import slider1 from "../Images/y21.jpg";
import slider2 from "../Images/Slider2.jpg";
import slider3 from "../Images/Slider3.jpg";
import "../Styles/Slider.css";

const Slider = () => {
  const images = [slider1, slider2, slider3];
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate(); // ⬅️ add this

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleRegisterClick = () => {
    navigate("/BookNowForm"); //  route to BookNowForm page
  };

  return (
    <div className="relative w-full h-[900px] overflow-hidden" id="home">
      {/* Slider container */}
      <div
        className="flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            className="w-full h-[900px] object-cover flex-shrink-0"
            alt={`slide-${index}`}
          />
        ))}
      </div>

      {/* Overlay Content */}
      <div className="absolute text-center left-0 right-0 top-[150px] mx-auto flex flex-col items-center">
        <h2 className="font-extrabold text-4xl text-violet-700">
          LIFE IS BETTER WITH YOGA
        </h2>
        <p className="slider__desc mt-2 max-w-xl text-gray-700">
          It is a long established fact that a reader will be distracted by the
          readable content of the page when looking at its layout.
        </p>
        <button
          type="button"
          onClick={handleRegisterClick} //  wire up
          className="slider__btn mt-4 px-6 py-2 bg-green-900 text-white rounded-full hover:bg-green-700 transition"
          aria-label="Get a Free Registration"
        >
          Get a Free Registration
        </button>
      </div>
    </div>
  );
};
export default Slider;