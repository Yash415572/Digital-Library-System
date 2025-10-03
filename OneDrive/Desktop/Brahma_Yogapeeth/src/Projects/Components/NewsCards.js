import React from "react";
import { news } from "./data";
import { Link } from "react-router-dom";
import Bali from "../Pages/Bali";

export default function NewsCards() {
  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {news.map((item, index) => (
        <Link to={item.link} key={index} className="block">
          <div className="rounded-lg shadow-lg p-4 cursor-pointer hover:shadow-xl transition">
            <img src={item.Img} alt={item.title} className="w-full h-40 object-cover rounded-md" />
            <h2 className="text-lg font-semibold mt-2">{item.title}</h2>
            <p className="text-sm text-gray-600">{item.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}