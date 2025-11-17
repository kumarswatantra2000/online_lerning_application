import React, { useEffect, useState } from "react";

const slides = [
  {
    text: "Take the first step towards a successful career with our support and expertise",
    img: "https://www.ducatindia.com/_next/image?url=%2Fstatic%2Fbanner%2Fjaipur.png&w=828&q=75",
  },
  {
    text: "Learn from the future: Explore our AI-powered courses",
    img: "	https://www.ducatindia.com/_next/image?url=%2Fstatic%2Fbanner%2Fpic9.png&w=828&q=75",
  },
  {
    text: "Our goal is to empower your career ambitions",
    img: "https://www.ducatindia.com/_next/image?url=%2Fstatic%2Fbanner%2Fpic2.png&w=828&q=75",
  },
  {
    text: "Your success is our mission, and we are dedicated to helping you reach your goals",
    img: "https://www.ducatindia.com/_next/image?url=%2Fstatic%2Fbanner%2Fpic9.png&w=828&q=75",
  },
  {
    text: "Unlock your potential with us, and watch your career dreams come to life",
    img: "https://www.ducatindia.com/_next/image?url=%2Fstatic%2Fbanner%2Fpic6.png&w=828&q=75",
  },
];

const CrouselPage = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const nextSlide = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000); // Auto-slide every 4s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[400px] overflow-hidden bg-gray-100 rounded-lg">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center justify-between w-full flex-shrink-0 p-6 md:p-12"
          >
            {/* Left Text */}
            <div className="md:w-1/2 text-center md:text-left">
              <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed">
                {slide.text}
              </p>
            </div>

            {/* Right Image */}
            <div className="md:w-1/2 flex justify-center">
              <img
                src={slide.img}
                alt="Banner"
                className="w-[300px] h-[300px] object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-3 transform -translate-y-1/2 bg-black/30 text-white p-3 rounded-full hover:bg-black/50"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-black/30 text-white p-3 rounded-full hover:bg-black/50"
      >
        ❯
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 w-full flex justify-center space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full ${
              current === idx ? "bg-blue-600" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default CrouselPage;
