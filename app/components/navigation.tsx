"use client";
import React, { useState } from "react";
import {
  Home,
  Image,
  Video,
  PenTool,
  PenLine,
  DraftingCompass,
  Folder,
} from "lucide-react";
import { useThemeClasses } from "../store/useTheme";

const NavigationComponent = () => {
  const [activeButton, setActiveButton] = useState("home");
  const { isDark } = useThemeClasses();

  const navItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "image", icon: Image, label: "Image" },
    { id: "video", icon: Video, label: "Video" },
    { id: "pen-tool", icon: PenTool, label: "Pen Tool" },
    { id: "pen-line", icon: PenLine, label: "Pen Line" },
    { id: "compass", icon: DraftingCompass, label: "Compass" },
    { id: "folder", icon: Folder, label: "Folder" },
  ];

  return (
    <div
      className={`hidden sm:flex items-center space-x-2 ${
        isDark
          ? "bg-gradient-to-r from-black/5 to-black border-black"
          : "bg-gradient-to-r from-gray-100 to-gray-100 border-white/20"
      } rounded-xl p-1 shadow-xs border transition-all duration-200`}
    >
      {navItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeButton === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActiveButton(item.id)}
            className={`
              group relative p-2 rounded-lg
              transition-colors duration-200 ease-out
              ${
                isActive
                  ? isDark
                    ? "bg-gray-100 shadow-sm px-3"
                    : "bg-white shadow-sm px-3"
                  : isDark
                  ? "hover:bg-gray-600"
                  : "hover:bg-gray-100"
              }
              focus:outline-none
            `}
            aria-label={item.label}
          >
            <IconComponent
              className={`
                w-3 h-3
                transition-colors duration-200 ease-out
                ${
                  isActive
                    ? isDark
                      ? "text-slate-900"
                      : "text-black"
                    : isDark
                    ? "text-gray-300 group-hover:text-white"
                    : "text-gray-600 group-hover:text-gray-800"
                }
              `}
              fill={isActive ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={isActive ? 0 : 2}
            />

            {/* Tooltip */}
            <div
              className={`
                absolute -top-10 left-1/2 transform -translate-x-1/2
                px-2 py-1 ${
                  isDark
                    ? "bg-gray-900 text-gray-100"
                    : "bg-gray-800 text-white"
                } text-xs rounded-md
                opacity-0 group-hover:opacity-100
                transition-opacity duration-200 ease-out
                pointer-events-none whitespace-nowrap
                z-50
              `}
            >
              {item.label}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default NavigationComponent;
