import React from "react";

const NotCatFound = () => {
  return (
    <div className="h-[500px] flex flex-col items-center justify-center bg-[#FFC0C7] px-6 dark:bg-[#3b1f24]">
      {/* Icon */}
      <div className="bg-white p-2 rounded-full shadow-md mb-5 dark:bg-slate-800">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-15 w-15 text-rose-500 dark:text-rose-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v4m0 4h.01M21 12A9 9 0 1112 3a9 9 0 019 9z"
          />
        </svg>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-2 dark:text-gray-100">
        No Blogs Found
      </h2>

      {/* Description */}
      <p className="text-gray-700 text-center max-w-md mb-6 dark:text-gray-300">
        This category doesn’t have any blogs right now. Please try another
        category.
      </p>

      {/* Button */}
      <button
        onClick={() => window.location.reload()}
        className="px-6 py-2 cursor-pointer bg-rose-500 text-white rounded-md hover:bg-rose-600 transition duration-300 dark:bg-rose-600 dark:hover:bg-rose-500"
      >
        Refresh
      </button>
    </div>
  );
};

export default NotCatFound;
