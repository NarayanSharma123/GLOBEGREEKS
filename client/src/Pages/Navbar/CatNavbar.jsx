import React from "react";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";

const CatNavbar = ({ selectedCat, setSelectedCat }) => {
  const menus = [
    { name: "All" },

    // Core Tech
    { name: "Tech" },
    { name: "AI" },
    { name: "ML" },
    { name: "DL" },
    { name: "GEN AI" },
    { name: "Robotics" },
    { name: "Automation" },
    { name: "Future" },
    { name: "Startups" },
    { name: "Internet" },
    { name: "Software" },
    { name: "Hardware" },
    { name: "Security" },
    { name: "Cyber" },
    { name: "Privacy" },
    { name: "Cloud" },
    { name: "Data" },
    { name: "Analytics" },
    { name: "Innovation" },
    { name: "Research" },
    { name: "Trends" },
    { name: "Updates" },

    // Web Development
    { name: "WebDev" },
    { name: "Frontend" },
    { name: "Backend" },
    { name: "Fullstack" },
    { name: "APIs" },
    { name: "UIUX" },
    { name: "Debug" },
    { name: "Tools" },

    // Coding Languages
    { name: "HTML" },
    { name: "CSS" },
    { name: "JavaScript" },
    { name: "TypeScript" },
    { name: "Python" },
    { name: "Java" },
    { name: "C" },

    // Libraries / Frameworks (popular)
    // Libraries / Frameworks
    { name: "React" },
    { name: "NextJS" },
    { name: "NodeJS" },
    { name: "Express" },

    // Python Frameworks / Libraries
    { name: "Django" },
    { name: "Flask" },
    { name: "FastAPI" },
    { name: "NumPy" },
    { name: "Pandas" },
    { name: "TensorFlow" },
    { name: "PyTorch" },
    { name: "OpenCV" },
    { name: "Scikit" },
    { name: "Matplotlib" },

    // Other Tech Areas
    { name: "OpenSource" },
    { name: "Linux" },
    { name: "Databases" },
    { name: "MongoDB" },
    { name: "SQL" },
    { name: "DevTips" },

    { name: "Other" },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="w-full bg-gray-700 dark:bg-[#020617] z-50 shadow-md flex items-center justify-start fixed top-26 px-10">
        {/* Menu Items */}
        <ul
          className="flex items-center gap-6 font-medium overflow-x-auto overflow-y-hidden text-white dark:text-gray-200 scrollbar-none w-full"
          style={{ scrollbarWidth: "none" }}
        >
          {menus.map((menu, idx) => (
            <li
              key={idx}
              onClick={() => setSelectedCat(menu.name)}
              className={`min-w-[90px] hover:bg-black dark:hover:bg-gray-800 flex justify-center items-center cursor-pointer p-1.5 ${
                selectedCat === menu.name && "bg-black dark:bg-gray-800"
              }`}
            >
              {menu.name}
            </li>
          ))}
        </ul>
      </nav>

      {/* Left Arrow */}
      <div className="fixed top-[6.5rem] z-50 bg-gray-700 dark:bg-[#020617] hover:bg-black dark:hover:bg-gray-800 text-white dark:text-gray-200 cursor-pointer font-bold text-3xl w-[30px] h-[33px] mt-0.5 flex justify-center items-center">
        <MdKeyboardArrowLeft />
      </div>

      {/* Right Arrow */}
      <div className="fixed top-[6.5rem] right-0 z-50 bg-gray-700 dark:bg-[#020617] hover:bg-black dark:hover:bg-gray-800 text-white dark:text-gray-200 cursor-pointer font-bold text-3xl w-[30px] h-[33px] mt-0.5 flex justify-center items-center">
        <MdKeyboardArrowRight />
      </div>
    </div>
  );
};

export default CatNavbar;
