"use client";
import OpenSrcCarousel from "./components/opwnsrc_carousel";
import WANCarousel from "./components/wan_carousel";
import Gallery from "./gallery";
import { useThemeClasses } from "./store/useTheme";

export default function Main() {
  const { bg } = useThemeClasses();

  return (
    <section className={`${bg} transition-colors duration-200`}>
      {/* horizontally scrollable container */}
      <div className=" py-8 flex gap-6 sm:gap-14 overflow-x-auto overflow-y-hidden scrollbar-hide mt-6 sm:mt-12 mb-4 sm:mb-8 sm:px-8">
        <div className="flex-shrink-0 ">
          <WANCarousel />
        </div>
        <div className="flex-shrink-0">
          <OpenSrcCarousel />
        </div>
      </div>

      <Gallery />

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
