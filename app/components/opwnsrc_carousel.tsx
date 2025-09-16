"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useThemeClasses } from "../store/useTheme";
import Image from "next/image";

const OpenSrcCarousel = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const { isDark, bg } = useThemeClasses();

  const slides = [
    {
      id: 1,
      image: "https://s.krea.ai/OSSKreaFlux1_poster.webp",
      alt: "Portrait",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1494869042583-f6c911f04b4c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
        "https://plus.unsplash.com/premium_photo-1697730180783-c94884d7abe3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Nature",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1633080471768-51e46157f679?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Abstract",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1726065235239-b20b88d43eea?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "technology",
    },
    {
      id: 7,
      image:
        "https://images.unsplash.com/photo-1506901437675-cde80ff9c746?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-gradient-to-r from-black/40 via-black/20 to-black/40"
              : "bg-gradient-to-r from-black/20 via-black/10 to-black/20"
          }`}
        >
          <Image
            src={slides[activeSlide].image}
            alt={slides[activeSlide].alt}
            fill
            unoptimized // ✅ disables Next optimization entirely
            className="object-cover transition-all duration-700 ease-in-out"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60" />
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
          <div className=" flex mt-15 justify-center text-center">
            <h1
              className="text-4xl sm:text-7xl font-bold text-white tracking-wide"
              style={{
                textShadow: isDark
                  ? "2px 2px 24px rgba(0,0,0,0.8)"
                  : "2px 2px 18px rgba(0,0,0,0.5)",
              }}
            ></h1>
          </div>

          {/* Bottom section with button */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 sm:gap-4">
            <div className="space-y-1 sm:space-y-2">
              <h2 className="text-xl sm:text-2xl font-medium text-white -tracking-tight ">
                FLUX.1 Krea
              </h2>
              <p
                className={`text-xs ${
                  isDark ? "text-white/80" : "text-white/60"
                } max-w-md leading-snug transition-colors duration-200`}
              >
                We&rsquo; re making the weight to our FLUX.1 Krea Mode
                open-source.
                <br className="hidden sm:block" /> Download and run our model
                weights, read the technical report, or
                <br className="hidden sm:block" /> generate with it in Krea
                Image.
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

      {/* Navigation arrows */}
      <div className="flex justify-end mt-4 mr-4 sm:mr-8 space-x-3 relative z-20">
        <button
          onClick={() =>
            setActiveSlide((prev) =>
              prev === 0 ? slides.length - 1 : prev - 1
            )
          }
          className={`p-1 rounded-full z-20 transition-all duration-300 ${
            isDark
              ? "bg-gray-600 hover:bg-gray-500"
              : "bg-gray-300 hover:bg-gray-400"
          }`}
        >
          <ChevronLeft
            className={`w-4 h-4 ${isDark ? "text-white" : "text-black"}`}
          />
        </button>

        <button
          onClick={() =>
            setActiveSlide((prev) =>
              prev === slides.length - 1 ? 0 : prev + 1
            )
          }
          className={`p-1 rounded-full z-20 transition-all duration-300 ${
            isDark
              ? "bg-gray-600 hover:bg-gray-500"
              : "bg-gray-300 hover:bg-gray-400"
          }`}
        >
          <ChevronRight
            className={`w-4 h-4 ${isDark ? "text-white" : "text-black"}`}
          />
        </button>
      </div>
    </div>
  );
};

export default OpenSrcCarousel;
