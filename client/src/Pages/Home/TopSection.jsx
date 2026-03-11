import React from "react";
import { Link } from "react-router-dom";
import AdContainer from "../Ads/AdContainer";

const TopSection = ({ scrollToLatest }) => {
  return (
    <div
      className="w-full h-screen flex justify-center items-center gap-2 flex-col
    bg-[#D9EEE1] dark:bg-[#1F3D34]"
    >
      <div className="flex justify-center flex-col items-center gap-1">
        <h1
          className="font-bold sm:text-3xl text-2xl ml-2 sm:ml-0 text-center
        text-gray-900 dark:text-gray-100"
        >
          Where Technology Meets Real Learning
        </h1>

        <h3
          className="text-base text-justify p-2 sm:p-0 sm:text-center sm:text-lg
        text-gray-500 dark:text-gray-300"
        >
          Stay updated with daily tech events, industry trends, and hands-on
          developer knowledge — all in one place.
        </h3>
      </div>

      <div className="mt-2">
        <Link to={"/blogs"}>
          <button
            className="p-3 rounded-lg text-lg bg-blue-500 text-white cursor-pointer
          hover:bg-blue-700 transition-all
          dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Explore Blogs
          </button>
        </Link>

        <button
          className="p-3 ml-3 mb-8 rounded-lg text-lg bg-gray-500 text-white cursor-pointer
        hover:bg-gray-700 transition-all
        dark:bg-gray-600 dark:hover:bg-gray-500"
          onClick={scrollToLatest}
        >
          Latest Articles
        </button>

        <AdContainer />
      </div>
    </div>
  );
};

export default TopSection;
