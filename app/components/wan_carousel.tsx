"use client";
import React, { useState, useEffect } from "react";
import { useThemeClasses } from "../store/useTheme";
import Image from "next/image";

const WANCarousel = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const { isDark, bg } = useThemeClasses();

  const slides = [
    {
      id: 1,
      image:
        "https://plus.unsplash.com/premium_photo-1672239496290-5061cfee7ebb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Portrait",
    },
    {
      id: 2,
      image:
        "https://plus.unsplash.com/premium_photo-1673631435428-ed7f36454b3b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Landscape",
    },
    {
      id: 3,
      image:
        "https://pbs.twimg.com/media/Gxkv4HNbAAAqa1U?format=jpg&name=4096x4096",
      alt: "Character",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800&h=600&fit=crop",
      alt: "Nature",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1756749500875-3b1c1f24fabf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Character",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Urban",
    },
    {
      id: 7,
      image:
        "https://images.unsplash.com/photo-1744014964503-21ffef66c935?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXJiYW4lMjBzY2VuZXxlbnwwfHwwfHx8MA%3D%3D",
      alt: "Scenic",
    },
    {
      id: 8,
      image:
        "https://images.unsplash.com/photo-1757877536122-35e42aa0b10b?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Scenic",
    },
  ];

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div
      className={`w-full max-w-[710px] mx-auto px-4 sm:px-0 sm:w-[710px] ${bg} transition-colors duration-200`}
    >
      {/* Main carousel container */}
      <div
        className={`relative w-full h-[250px] sm:h-[375px] rounded-2xl overflow-hidden ${
          isDark ? "shadow-gray-900/50" : "shadow-black"
        } shadow-sm transition-all duration-200`}
      >
        {/* Background image with overlay */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="flex h-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeSlide * (100 / 3)}%)` }}
          >
            {slides.map((slide, idx) => (
              <div key={idx} className="relative w-1/3 h-full flex-shrink-0">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  unoptimized
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute inset-0 ${
                    isDark
                      ? "bg-gradient-to-r from-black/40 via-black/20 to-black/40"
                      : "bg-gradient-to-r from-black/20 via-black/10 to-black/20"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content overlay */}
        <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-6">
          {/* Top label */}
          <div className="flex justify-between items-start">
            <span
              className={`text-[9px] ${
                isDark ? "text-white/70" : "text-white/50"
              } font-medium uppercase tracking-wider transition-colors duration-200`}
            >
              NEW IMAGE MODEL
            </span>
          </div>

          {/* Main content */}
          <div className=" flex mt-10 sm:mt-20 justify-center text-center">
            <h1
              className="text-4xl sm:text-[75px] font-bold text-white tracking-wider"
              style={{
                textShadow: isDark
                  ? "2px 2px 24px rgba(0,0,0,0.8)"
                  : "2px 2px 18px rgba(0,0,0,0.5)",
              }}
            >
              WAN 2.2
            </h1>
          </div>

          {/* Bottom section with button */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 sm:gap-4">
            <div className="space-y-1 sm:space-y-2">
              <h2 className="text-xl sm:text-2xl font-medium text-white -tracking-tight ">
                WAN 2.2 Image generation
              </h2>
              <p
                className={`text-xs ${
                  isDark ? "text-white/80" : "text-white/60"
                } max-w-md leading-snug transition-colors duration-200`}
              >
                Generate complex images with the brand new and powerful
                <br className="hidden sm:block" />
                WAN 2.2 model. Exceptional prompt adherence and ultra-
                <br className="hidden sm:block" />
                realistic textures.
              </p>
            </div>

            <button
              className={`${
                isDark
                  ? "bg-gray-100 text-black hover:bg-white"
                  : "bg-white text-black hover:bg-gray-100"
              } px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 self-start sm:self-auto`}
            >
              Try WAN 2.2
            </button>
          </div>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-end mt-4 mr-4 sm:mr-8 space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === activeSlide
                ? isDark
                  ? "w-2 h-2 bg-white"
                  : "w-2 h-2 bg-black"
                : isDark
                ? "w-2 h-2 bg-gray-600 hover:bg-gray-500"
                : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default WANCarousel;
