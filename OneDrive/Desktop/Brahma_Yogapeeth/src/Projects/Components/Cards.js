import React from "react";
import { Link } from "react-router-dom";

const Cards = ({ ImgSrc, title, desc, link }) => {
  return (
    <Link to={link} className="block w-80">
      <div className="rounded-lg shadow-lg p-4 cursor-pointer hover:shadow-xl transition">
        <img 
          src={ImgSrc} 
          alt={title} 
          className="w-full h-40 object-cover rounded-md" 
        />
        <h2 className="text-lg font-semibold mt-2">{title}</h2>
        <p className="text-sm text-gray-600">{desc}</p>
      </div>
    </Link>
  );
};

export default Cards;
