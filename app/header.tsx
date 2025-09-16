import React, { useState } from "react";
import {
  Bell,
  Sun,
  Moon,
  HelpCircle,
  Menu,
  X,
  Home,
  Settings,
  User,
  Search,
  Star,
  Calendar,
  ImageIcon,
} from "lucide-react";
import { useTheme, useThemeClasses } from "./store/useTheme";
import NavigationComponent from "./components/navigation";

// Mobile Sidebar Component
interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

// Mobile Sidebar Component
const MobileSidebar = ({ isOpen, onClose, isDark }: MobileSidebarProps) => {
  const navigationItems = [
    { icon: Home, label: "Home", href: "#" },
    { icon: Search, label: "Search", href: "#" },
    { icon: Star, label: "Favorites", href: "#" },
    { icon: Calendar, label: "Calendar", href: "#" },
    { icon: User, label: "Profile", href: "#" },
    { icon: Settings, label: "Settings", href: "#" },
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className={`fixed inset-0 ${isDark ? "bg-black/30" : "bg-white/30"}
        border-r shadow-lg bg-opacity-50 z-40 md:hidden`}
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed top-0 left-0 h-full w-64 z-50 transform transition-transform duration-300 ease-in-out md:hidden
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        ${isDark ? "bg-black/100 border-slate-700" : "bg-white border-gray-200"}
        border-r shadow-lg text-xs
      `}
      >
        {/* Sidebar Header */}
        <div
          className={`flex items-center justify-between p-4 ${
            isDark ? "border-slate-700" : "border-gray-200"
          } border-b`}
        >
          <div className="flex items-center space-x-2">
            <div
              className={`w-8 h-8 ${
                isDark ? "bg-white" : "bg-gray-800"
              } rounded-lg flex items-center justify-center`}
            >
              <div
                className={`w-4 h-4 ${
                  isDark ? "bg-gray-800" : "bg-white"
                } rounded-sm`}
              ></div>
            </div>
            <span
              className={`font-semibold ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Menu
            </span>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg ${
              isDark
                ? "hover:bg-slate-800 text-gray-300"
                : "hover:bg-gray-100 text-gray-600"
            } transition-colors duration-200`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-4">
          <ul className="space-y-2">
            {navigationItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className={`
                    flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-200
                    ${
                      isDark
                        ? "text-gray-300 hover:bg-slate-800 hover:text-white"
                        : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Info at Bottom */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-4 ${
            isDark ? "border-slate-700" : "border-gray-200"
          } border-t`}
        >
          <div className="flex items-center space-x-3">
            <button className="w-10 h-10 bg-gradient-to-br from-rose-300 via-gray-400 to-amber-50 rounded-full flex items-center justify-center text-white font-medium"></button>
            <div>
              <p
                className={`text-sm font-medium ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                benevolentminimalist
              </p>
              <p
                className={`text-xs ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                View profile
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const MobileFriendlyHeader = () => {
  const { toggleTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const { isDark } = useThemeClasses();

  const bg = isDark ? "bg-black" : "bg-white";
  const border = isDark ? "border-slate-700" : "border-gray-200";

  return (
    <>
      <header
        className={`flex items-center justify-between px-6 py-2 ${bg} ${border} h-12 transition-colors duration-200`}
      >
        {/* Left section - Logo and user dropdown */}
        <div className="flex items-center space-x-5">
          {/* Mobile Menu Button (replaces logo on mobile) */}
          <button
            onClick={toggleSidebar}
            className={`md:hidden p-1 rounded-lg transition-colors duration-200 ${
              isDark ? "hover:bg-slate-800" : "hover:bg-gray-100"
            }`}
          >
            <Menu
              className={`w-5 h-5 ${isDark ? "text-white" : "text-gray-800"}`}
            />
          </button>

          {/* Logo/Menu icon - hidden on mobile */}
          <div
            className={`hidden md:block w-3 h-6 ${
              isDark ? "bg-white" : "bg-gray-800"
            } rounded-sm flex items-center justify-center transition-colors duration-200`}
          >
            <div
              className={`w-3 h-3 ${
                isDark ? "bg-gray-800" : "bg-white"
              } rounded-sm`}
            ></div>
          </div>

          {/* User dropdown - hidden on mobile */}
          <div
            className={`hidden md:flex items-center space-x-2 text-xs ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {/* Profile avatar */}
            <button className="w-6 h-6 bg-gradient-to-br from-rose-300 via-gray-400 to-amber-50 rounded-full flex items-center justify-center text-white text-sm font-medium"></button>

            <span
              className={`${
                isDark ? "text-gray-400" : "text-gray-500"
              } transition-colors duration-200`}
            >
              benevolentminimalist
            </span>
            <svg
              className={`w-4 h-4 ${
                isDark ? "text-gray-400" : "text-gray-400"
              } transition-colors duration-200`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        <NavigationComponent />

        {/* Right section - Gallery, Support, Notifications, Theme Toggle */}
        <div className="flex items-center space-x-2">
          {/* Gallery button - hidden on small mobile */}
          <button
            className={`hidden sm:flex items-center space-x-1 px-3 py-1 text-[10px] ${
              isDark
                ? "text-slate-300 bg-slate-900 hover:bg-slate-800"
                : "text-slate-600 bg-gray-100 hover:bg-gray-200"
            } rounded-lg tracking-tight transition-all duration-200`}
          >
            <ImageIcon className="w-3 h-3" />
            <span>Gallery</span>
          </button>

          {/* Support button - hidden on mobile */}
          <button
            className={`hidden md:flex items-center space-x-1 px-3 py-1 text-[10px] ${
              isDark
                ? "text-slate-300 bg-slate-900 hover:bg-slate-800"
                : "text-slate-600 bg-gray-100 hover:bg-gray-200"
            } rounded-lg tracking-tight transition-all duration-200`}
          >
            <HelpCircle className="w-3 h-3" />
            <span>Support</span>
          </button>

          {/* Notification bell */}
          <button
            className={`p-1 ${
              isDark ? "hover:bg-slate-800" : "hover:bg-gray-100"
            } rounded-lg relative shadow transition-colors duration-200`}
          >
            <Bell
              stroke={isDark ? "white" : "black"}
              fill={isDark ? "white" : "black"}
              className="w-3 h-3 transition-colors duration-200"
            />
          </button>

          {/* Theme toggle button */}
          <button
            onClick={toggleTheme}
            className={`p-1 ${
              isDark ? "hover:bg-slate-800" : "hover:bg-gray-100"
            } rounded-lg shadow transition-all duration-200 hover:scale-105`}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            {isDark ? (
              <Sun
                stroke="white"
                fill="white"
                className="h-3 w-3 transition-colors duration-200"
              />
            ) : (
              <Moon
                stroke="black"
                fill="black"
                className="h-3 w-3 transition-colors duration-200"
              />
            )}
          </button>

          {/* Profile avatar */}
          <button className="w-6 h-6 bg-gradient-to-br from-rose-300 via-gray-400 to-amber-50 rounded-full flex items-center justify-center text-white text-sm font-medium hover:scale-105 transition-transform duration-200"></button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isDark={isDark}
      />
    </>
  );
};

export default MobileFriendlyHeader;
