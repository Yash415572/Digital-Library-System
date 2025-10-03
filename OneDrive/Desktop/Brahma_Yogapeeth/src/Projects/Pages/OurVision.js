import React, { useState } from "react";
import y20 from "../Images/y20.jpg";
import y2 from "../Images/y2.jpg";
import { FaPlus } from "react-icons/fa";
import { BsDash } from "react-icons/bs";

const OurVision = () => {
  const [openIndex, setOpenIndex] = useState(0); // default first open

  const faqs = [
    {
      question:
        "What language is used for teaching and talking at Brahma Yogapeeth in Rishikesh?",
      answer:
        "The main language used is English, but teachers can also explain in Hindi if needed. So both Indian and international students can understand easily.",
    },
    {
      question:
        "Do I have to pay extra for books or study materials, or is it already included in the course fee?",
      answer:
        "No extra charges. All books, study materials, and manuals are included in the course fee you pay.",
    },
    {
      question: "How can I reach Brahma Yogapeeth in Rishikesh?",
      answer:
        "You can reach Brahma Yogapeeth easily:\n\nBy Air: Nearest airport is Jolly Grant Airport (Dehradun), about 30–40 minutes away.\n\nBy Train: Take a train to Haridwar, then travel by taxi or bus to Rishikesh.\n\nBy Road: Direct buses and taxis are available from Delhi and nearby cities.\n\nThe school can help you with travel guidance or arrange pickup, if requested in advance.",
    },
    {
      question: "Is there any medical help available at the school if someone gets sick or injured?",
      answer:
        "Yes, basic medical support is available, and the staff will help you get medical care if needed.",
    },
    {
      question: "Can we use phones or other gadgets during the class?",
      answer:
        "No, using phones or gadgets is not allowed during class. This helps maintain focus and discipline during learning and practice.",
    },
    {
      question: "How many students are there in one group or batch for each course?",
      answer:
        "Each batch usually has around 15 to 20 students. This helps teachers give proper attention to everyone.",
    },
    {
      question:
        "Which visa should I apply for to join the course, and does Brahma Yogapeeth help with getting it?",
      answer:
        "International students should apply for a Tourist Visa to India.\nBrahma Yogapeeth provides a booking confirmation letter, which can help in the visa application. However, the school does not issue visas directly.",
    },
    {
      question: "Do I need to bring my own yoga mat and other yoga equipment?",
      answer:
        "No need to bring anything. The school provides yoga mats, blocks, straps, and other required equipment.",
    },
    {
      question: "What types of yoga courses does Brahma Yogapeeth offer to students?",
      answer:
        "Brahma Yogapeeth offers:\n\n200-Hour Yoga Teacher Training Course\n300-Hour Yoga Teacher Training\n500-Hour Yoga Teacher Training\nShort-term yoga and meditation courses\nRetreats and wellness programs\n\nThese are suitable for both beginners and experienced yoga practitioners.",
    },
    {
      question: "Do you give full information about each yoga course before joining?",
      answer:
        "Yes, complete course details are available on the official website, and you can also get information via WhatsApp, phone, or email if you contact the school.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
   <div>
  {/* Banner */}
  <div className="relative w-full h-[400px] overflow-hidden" id="OurVision">
    {/* Background Image */}
    <img
      src={y20}
      className="w-full h-full object-cover"
      alt="Yoga Banner"
    />

    {/* Blur/Overlay at bottom */}
    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 to-transparent"></div>

    {/* Text Content */}
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
        Watch Our Latest Yoga Club Video
      </h2>
      <p className="mt-4 text-white font-medium max-w-2xl drop-shadow-md">
        It is a long established fact that a reader will be distracted by the
        readable content of the page when looking at its layout.
      </p>
    </div>
  </div>


      {/* OurVision Section */}
      <div className="main__OurVision flex flex-col md:flex-row gap-10 px-6 py-10">
        {/* OurVision Card */}
        <div className="OurVision flex-1 bg-white shadow p-6 rounded-lg">
          <h1 className="text-2xl font-bold mb-10 justify-center">Our Vision</h1>
          <div className="OurVision__inner">
            <img src={y2} className="test__img rounded-full mb-6 w-60 h-60 object-cover mx-auto" alt="User" />
            <p className="OurVision__para text-sm leading-6">
              At Brahma Yogapeeth, our mission is to share the traditional teachings of yoga with love, honesty, and personal attention. We are here to guide you on your journey—whether you’re taking your first step or deepening your practice.
            </p>
            <h6 className="mt-4 font-semibold">Shiv Kumar Singh</h6>
            <p className="font-normal text-sm">Founder</p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="Question flex-1">
          <h2 className="text-2xl font-bold mb-2">Frequently Asked Questions</h2>
          <div className="underline mb-4"></div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`border rounded-lg overflow-hidden transition-all duration-500 ${
                  openIndex === index ? "border-pink-600" : "border-gray-200"
                }`}
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className={`w-full flex justify-between items-center px-4 py-3 text-left text-sm font-semibold ${
                    openIndex === index
                      ? "bg-pink-600 text-white"
                      : "bg-pink-100 text-gray-800 hover:bg-pink-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {openIndex === index ? (
                      <BsDash className="text-lg" />
                    ) : (
                      <FaPlus className="text-sm text-pink-700" />
                    )}
                    {faq.question}
                  </span>
                </button>

                {/* Answer with fade + expand */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    openIndex === index
                      ? "max-h-[500px] opacity-100 p-4"
                      : "max-h-0 opacity-0 p-0"
                  } overflow-hidden bg-white text-gray-700 text-sm leading-6`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default OurVision;
