import React from "react";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";

const CatNavbar = ({ selectedCat, setSelectedCat }) => {
  const menus = [
    { name: "All" },

    // 🚀 Trending / Important First
    { name: "Technology" },
    { name: "Artificial Intelligence" },
    { name: "Startups" },
    { name: "Future Technology" },
    { name: "Tech Trends" },
    { name: "Tech Innovation" },

    // 📖 Stories (grouped together)
    { name: "Inspiring Stories" },
    { name: "Untold Stories" },
    { name: "Case Studies" },
    { name: "Stories" },

    // 💻 Development (core skills)
    { name: "Web Development" },
    { name: "Software Development" },
    { name: "Software Engineering" },
    { name: "DevOps" },
    { name: "UI UX Design" },
    { name: "Developer Tools" },
    { name: "Debugging" },

    // 🌐 Programming Languages
    { name: "JavaScript" },
    { name: "Python" },
    { name: "Java" },
    { name: "TypeScript" },
    { name: "C Programming" },
    { name: "HTML" },
    { name: "CSS" },

    // ⚙️ Frameworks
    { name: "React.js" },
    { name: "Next.js" },
    { name: "Node.js" },
    { name: "Express.js" },

    // 🧠 Data & Cloud
    { name: "Data Science" },
    { name: "Data Analytics" },
    { name: "Cloud Computing" },
    { name: "Databases" },

    // 🔐 Security
    { name: "Cyber Security" },
    { name: "Data Privacy" },

    // 🤖 Advanced Tech
    { name: "Robotics" },
    { name: "Automation" },
    { name: "Natural Language Processing" },
    { name: "Blockchain" },
    { name: "Crypto" },
    { name: "Emerging Technologies" },

    // 🖥️ Systems
    { name: "Computer Hardware" },
    { name: "Computer Networking" },
    { name: "Operating Systems" },
    { name: "Computer" },
    { name: "IT Infrastructure" },

    // 🌍 General
    { name: "Internet" },
    { name: "Digital Transformation" },

    // 📦 Others
    { name: "Open Source" },
    { name: "Linux" },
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
