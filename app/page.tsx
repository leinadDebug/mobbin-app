"use client";
import Header from "./header";
import Main from "./main_content";
import { useThemeClasses } from "./store/useTheme";

export default function Home() {
  const { bg } = useThemeClasses();

  return (
    <div
      className={`max-w-7xl mx-auto rounded-lg min-h-screen ${bg} transition-colors duration-200`}
    >
      <Header />
      <Main />
    </div>
  );
}
