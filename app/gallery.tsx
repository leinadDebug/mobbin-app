"use client";
import React, { useState } from "react";
import {
  ChevronDown,
  DraftingCompass,
  Image,
  LoaderPinwheel,
  MicVocal,
  Pen,
  PenLine,
  PersonStanding,
  Video,
} from "lucide-react";
import { useThemeClasses } from "./store/useTheme";

const Gallery = () => {
  const { isDark, bg, text } = useThemeClasses();

  const tools = [
    {
      id: "image",
      title: "Image",
      badge: "New",
      description: "Generate images with custom styles in Flux and Ideogram.",
      icon: Image,
      iconBg: "bg-gradient-to-b from-slate-700 to-white/20",
      iconColor: "text-white",
      fill: "transparent",
    },
    {
      id: "video",
      title: "Video",
      badge: null,
      description: "Generate videos with Hailuo Pika, Runway, Luma, and more.",
      icon: Video,
      iconBg: "bg-gradient-to-b from-yellow-400 to-yellow-400",
      iconColor: "text-white",
      fill: "white",
    },
    {
      id: "realtime",
      title: "Realtime",
      badge: null,
      description: "Realtime AI rendering on a canvas. Instant feedback loops.",
      icon: PenLine,
      iconBg: "bg-gradient-to-b from-sky-600/90 to-sky-600/10",
      iconColor: "transparent",
      fill: "white",
    },
    {
      id: "enhancer",
      title: "Enhancer",
      badge: "New",
      description: "Upscale and enhance images and videos up to 22K.",
      icon: Pen,
      iconBg: "bg-gradient-to-b from-slate-950 to-slate-400",
      iconColor: "text-gray",
      fill: "white",
    },
    {
      id: "edit",
      title: "Edit",
      badge: "New",
      description:
        "Add objects, change style, or expand photos and generations.",
      icon: DraftingCompass,
      iconBg: "bg-gradient-to-b from-purple-800 to-purple-400",
      iconColor: "white",
      fill: "white",
    },
    {
      id: "video-lipsync",
      title: "Video Lipsync",
      badge: "New",
      description: "Lip sync any video to any audio.",
      icon: MicVocal,
      iconBg: "bg-gradient-to-b from-teal-900 to-yellow-200",
      iconColor: "text-teal-900",
      fill: "white",
    },
    {
      id: "motion-transfer",
      title: "Motion Transfer",
      badge: "New",
      description: "Transfer motion to images and animate characters.",
      icon: PersonStanding,
      iconBg: "bg-gradient-to-b from-black to-black",
      iconColor: "white",
      fill: "white",
    },
    {
      id: "train",
      title: "Train",
      badge: null,
      description:
        "Teach Krea to replicate your style, products, or characters.",
      icon: LoaderPinwheel,
      iconBg: "white",
      iconColor: "text-pink-600",
      fill: "transparent",
    },
  ];

  const [showAll, setShowAll] = useState(false);
  const visibleTools = showAll ? tools : tools.slice(0, 4);

  return (
    <div className={`px-4 sm:px-8 ${bg} transition-colors duration-200`}>
      <div className="flex items-center justify-between mb-4">
        <h1
          className={`text-lg font-bold ${text} tracking-tight transition-colors duration-200`}
        >
          Generate
        </h1>
        <button
          onClick={() => setShowAll((prev) => !prev)}
          className={`flex items-center space-x-1 text-xs ${
            isDark
              ? "text-blue-400 hover:text-blue-300"
              : "text-blue-600 hover:text-blue-700"
          } transition-colors duration-200`}
        >
          <ChevronDown
            className={`w-4 h-4 transition-all duration-500 ease-in-out ${
              showAll ? "rotate-0" : "rotate-180"
            }`}
          />
          <span className="transition-all duration-300">
            {showAll ? "Show less" : "Show all"}
          </span>
        </button>
      </div>

      {/* Tools Grid Container with smooth height transitions */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-4 transition-all duration-700 ease-in-out overflow-y-scroll sm:overflow-hidden"
        style={{
          maxHeight: showAll
            ? `${Math.ceil(tools.length / 4) * 120}px`
            : `${Math.ceil(visibleTools.length / 4) * 120}px`,
        }}
      >
        {tools.map((tool, index) => {
          const Icon = tool.icon;
          const isVisible = index < visibleTools.length || showAll;

          return (
            <div
              key={tool.id}
              className={`flex items-center justify-between ${
                isDark
                  ? "bg-black/50 hover:bg-slate-95070"
                  : "bg-gray-50 hover:bg-gray-100"
              } rounded-xl cursor-pointer group py-1 transform transition-all duration-500 ease-in-out ${
                isVisible
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-4 scale-95 pointer-events-none"
              }`}
              style={{
                transitionDelay: `${index * 50}ms`,
              }}
            >
              <div className="flex items-center space-x-2 flex-1">
                {/* Icon with smooth hover */}
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 ${tool.iconBg} rounded-lg flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-110 group-hover:shadow-md`}
                >
                  <Icon
                    className={`w-4 h-4 sm:w-5 sm:h-5 ${tool.iconColor} transition-all duration-300 group-hover:scale-110`}
                    fill={tool.fill}
                  />
                </div>

                {/* Content with smooth transitions */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-0.5">
                    <h3
                      className={`font-semibold text-xs transition-colors duration-200 ${
                        isDark
                          ? "text-white group-hover:text-gray-200"
                          : "text-gray-900 group-hover:text-gray-700"
                      }`}
                    >
                      {tool.title}
                    </h3>
                    {tool.badge && (
                      <span
                        className={`px-1.5 text-[10px] font-medium rounded-full transition-all duration-300 group-hover:scale-105 ${
                          isDark
                            ? "bg-blue-600 text-blue-100 group-hover:bg-blue-500"
                            : "bg-blue-500 text-blue-100 group-hover:bg-blue-600"
                        }`}
                      >
                        {tool.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[10px] leading-3.5 tracking-tight transition-colors duration-200 ${
                      isDark
                        ? "text-gray-400 group-hover:text-gray-300"
                        : "text-gray-500 group-hover:text-gray-600"
                    }`}
                  >
                    {tool.description}
                  </p>
                </div>
              </div>

              {/* Open Button with enhanced animations */}
              <button
                className={`ml-2 sm:ml-3 px-3 sm:px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-300 ease-out hover:scale-105 hover:shadow-md active:scale-95 transform ${
                  isDark
                    ? "text-gray-200 bg-gray-700 hover:text-white hover:bg-gray-600"
                    : "text-gray-700 bg-gray-100 hover:text-gray-900 hover:bg-white"
                }`}
              >
                <span className="transition-all duration-200">Open</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Gallery;
