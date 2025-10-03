import React, { useState } from "react";
import { FaWhatsapp, FaTimes } from "react-icons/fa";

const DiscountCard = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="fixed top-1/3 right-0 z-50">
      {isOpen ? (
        <div className="relative bg-white shadow-xl w-64 rounded-l-lg overflow-hidden">
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute -left-5 top-2 bg-purple-700 text-white w-6 h-6 flex items-center justify-center rounded-full"
          >
            <FaTimes size={12} />
          </button>

          {/* Content */}
          <div className="p-4">
            <p className="text-xs font-semibold text-gray-700">
              SPECIAL DISCOUNT AVAILABLE FOR INDIAN STUDENTS
            </p>

            <div className="bg-purple-700 text-white p-3 mt-3 rounded">
              <p className="text-xs font-semibold">WHATSAPP FOR MORE INFO</p>
              <a
                href="https://wa.me/919368979367"
                className="flex items-center gap-2 mt-2 text-sm"
              >
                <FaWhatsapp className="text-lg" />
                +91 9119070101
              </a>
            </div>
          </div>
        </div>
      ) : (
        /* Toggle Button when closed */
        <button
          onClick={() => setIsOpen(true)}
          className="bg-purple-700 text-white px-2 py-6 rounded-l-lg shadow-lg"
        >
          ❯
        </button>
      )}
    </div>
  );
};

export default DiscountCard;
