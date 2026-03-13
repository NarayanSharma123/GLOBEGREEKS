import React from "react";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";

const CatNavbar = ({ selectedCat, setSelectedCat }) => {
  // const menus = [
  //   { name: "All" },

  //   // Core Tech
  //   { name: "Tech" },
  //   { name: "AI" },
  //   { name: "ML" },
  //   { name: "DL" },
  //   { name: "GEN AI" },
  //   { name: "Robotics" },
  //   { name: "Automation" },
  //   { name: "Future" },
  //   { name: "Startups" },
  //   { name: "Internet" },
  //   { name: "Software" },
  //   { name: "Hardware" },
  //   { name: "Security" },
  //   { name: "Cyber" },
  //   { name: "Privacy" },
  //   { name: "Cloud" },
  //   { name: "Data" },
  //   { name: "Analytics" },
  //   { name: "Innovation" },
  //   { name: "Research" },
  //   { name: "Trends" },
  //   { name: "Updates" },

  //   // Web Development
  //   { name: "WebDev" },
  //   { name: "Frontend" },
  //   { name: "Backend" },
  //   { name: "Fullstack" },
  //   { name: "APIs" },
  //   { name: "UIUX" },
  //   { name: "Debug" },
  //   { name: "Tools" },

  //   // Coding Languages
  //   { name: "HTML" },
  //   { name: "CSS" },
  //   { name: "JavaScript" },
  //   { name: "TypeScript" },
  //   { name: "Python" },
  //   { name: "Java" },
  //   { name: "C" },

  //   // Libraries / Frameworks (popular)
  //   // Libraries / Frameworks
  //   { name: "React" },
  //   { name: "NextJS" },
  //   { name: "NodeJS" },
  //   { name: "Express" },

  //   // Python Frameworks / Libraries
  //   { name: "Django" },
  //   { name: "Flask" },
  //   { name: "FastAPI" },
  //   { name: "NumPy" },
  //   { name: "Pandas" },
  //   { name: "TensorFlow" },
  //   { name: "PyTorch" },
  //   { name: "OpenCV" },
  //   { name: "Scikit" },
  //   { name: "Matplotlib" },

  //   // Other Tech Areas
  //   { name: "OpenSource" },
  //   { name: "Linux" },
  //   { name: "Databases" },
  //   { name: "MongoDB" },
  //   { name: "SQL" },
  //   { name: "DevTips" },

  //   { name: "Other" },
  // ];
  const menus = [
    { name: "All" },
    // Core Tech
    { name: "Technology" },
    { name: "Artificial Intelligence" },
    { name: "Machine Learning" },
    { name: "Deep Learning" },
    { name: "Generative AI" },
    { name: "Robotics Engineering" },
    { name: "Automation Technology" },
    { name: "Future Technology" },
    { name: "Startup Ecosystem" },
    { name: "Internet Technology" },
    { name: "Software Development" },
    { name: "Computer Hardware" },
    { name: "Cyber Security" },
    { name: "Cybersecurity Threats" },
    { name: "Data Privacy" },
    { name: "Cloud Computing" },
    { name: "Data Science" },
    { name: "Data Analytics" },
    { name: "Technology Innovation" },
    { name: "Technology Research" },
    { name: "Technology Trends" },
    { name: "Technology Updates" },

    // Web Development
    { name: "Web Development" },
    { name: "Frontend Development" },
    { name: "Backend Development" },
    { name: "Full Stack Development" },
    { name: "API Development" },
    { name: "UI UX Design" },
    { name: "Debugging Techniques" },
    { name: "Developer Tools" },

    // Coding Languages
    { name: "HTML Programming" },
    { name: "CSS Styling" },
    { name: "JavaScript Programming" },
    { name: "TypeScript Programming" },
    { name: "Python Programming" },
    { name: "Java Programming" },
    { name: "C Programming" },

    // Libraries / Frameworks
    { name: "React.js Library" },
    { name: "Next.js Framework" },
    { name: "Node.js Runtime" },
    { name: "Express.js Framework" },

    // Python Frameworks / Libraries
    { name: "Django Framework" },
    { name: "Flask Framework" },
    { name: "FastAPI Framework" },
    { name: "NumPy Library" },
    { name: "Pandas Library" },
    { name: "TensorFlow Library" },
    { name: "PyTorch Library" },
    { name: "OpenCV Computer Vision" },
    { name: "Scikit Learn Library" },
    { name: "Matplotlib Visualization" },

    // Other Tech Areas
    { name: "Open Source Software" },
    { name: "Linux Operating System" },
    { name: "Database Systems" },
    { name: "MongoDB Database" },
    { name: "SQL Database" },
    { name: "Developer Tips" },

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
              className={`inline-flex items-center justify-center whitespace-nowrap px-4 py-1.5 hover:bg-black dark:hover:bg-gray-800 cursor-pointer ${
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
