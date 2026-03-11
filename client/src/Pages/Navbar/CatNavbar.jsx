import React from "react";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";

const CatNavbar = ({ selectedCat, setSelectedCat }) => {
  const menus = [
    { name: "All" },

    // Generic / Content Type
    { name: "News" },
    { name: "Affairs" },
    { name: "Trend" },
    { name: "Viral" },
    { name: "Updates" },
    { name: "Learn" },
    { name: "Code" },
    { name: "Biz" },
    { name: "Money" },
    { name: "Startups" },
    { name: "Crime" },
    { name: "Cases" },
    { name: "Stories" },
    { name: "Fiction" },
    { name: "18+" },
    { name: "Ebooks" },
    { name: "Docs" },
    { name: "Files" },
    { name: "Assets" },
    { name: "Tools" },
    { name: "Opinions" },
    { name: "Talks" },
    { name: "Rants" },
    { name: "Forum" },
    { name: "Alerts" },
    { name: "Reviews" },
    { name: "Compare" },
    { name: "Tests" },
    { name: "Research" },
    { name: "Insights" },
    { name: "Life" },
    { name: "Fun" },
    { name: "Facts" },

    // Topic Based (Shortened)
    { name: "Tech" },
    { name: "AI" },
    { name: "Security" },
    { name: "Crypto" },
    { name: "Robotics" },
    { name: "Founder" },
    { name: "Finance" },
    { name: "Stocks" },
    { name: "Realty" },
    { name: "Shop" },
    { name: "Health" },
    { name: "Diet" },
    { name: "Mind" },
    { name: "Sports" },
    { name: "Yoga" },
    { name: "Study" },
    { name: "Career" },
    { name: "Focus" },
    { name: "Speak" },
    { name: "Lead" },
    { name: "Travel" },
    { name: "Food" },
    { name: "Style" },
    { name: "Photo" },
    { name: "Decor" },
    { name: "Cars" },
    { name: "Games" },
    { name: "Movies" },
    { name: "Music" },
    { name: "Books" },
    { name: "History" },
    { name: "Science" },
    { name: "Climate" },
    { name: "Think" },
    { name: "Myths" },
    { name: "Love" },
    { name: "Parent" },
    { name: "Soul" },
    { name: "Art" },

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
