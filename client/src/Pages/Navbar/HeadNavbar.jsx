import React, { useState, useEffect } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const HeadNavbar = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="w-full z-50 flex justify-between items-center p-2 bg-gray-200 fixed top-0 dark:bg-[#020617]">
      <p className="dark:text-gray-100">You can change website mode.</p>

      <div
        className="text-xl sm:text-2xl cursor-pointer mr-3"
        onClick={toggleTheme}
      >
        {theme === "dark" ? (
          <MdLightMode className="text-yellow-300" />
        ) : (
          <MdDarkMode />
        )}
      </div>
    </div>
  );
};

export default HeadNavbar;
