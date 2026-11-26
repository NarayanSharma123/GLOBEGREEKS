import React, { useState } from "react";
import {
  FiSettings,
  FiGlobe,
  FiShare2,
  FiMap,
  FiFileText,
  FiSearch,
} from "react-icons/fi";
import { IoSettingsSharp } from "react-icons/io5";
import RobotsManagement from "./components/RobotsManagement";
import SitemapManagement from "./components/SitemapManagement";

const SEOSettings = () => {
  const tabs = [
    // {
    //   icon: FiSettings,
    //   title: "General SEO",
    // },
    // {
    //   icon: FiShare2,
    //   title: "Meta & Social SEO",
    // },
    {
      icon: FiMap,
      title: "Sitemap Management",
    },
    {
      icon: FiFileText,
      title: "Robots.txt Management",
    },
    // {
    //   icon: FiSearch,
    //   title: "SEO Preview & Testing",
    // },
  ];

  const [selectedTab, setSelectedTab] = useState("Sitemap Management");

  return (
    <div className="w-full min-h-screen bg-[#121212] p-4">
      <div className="w-full space-y-6">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-[#FF8C42]/20 to-[#FF6B00]/10 border border-[#FF8C42]/20 flex items-center justify-center">
            <IoSettingsSharp className="text-[#FF8C42] text-4xl" />
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              SEO Settings
            </h1>
            <p className="text-sm text-[#888888] mt-1">
              Optimize your website for search engines and social media.
            </p>
          </div>
        </div>

        {/* TABS */}
        <div className="w-full bg-[#101010] border border-[#303030] rounded-xl p-2">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              const isActive = selectedTab === tab.title;

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedTab(tab.title)}
                  className={`shrink-0 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-[#FF8C42]/15 text-[#FF8C42] border border-[#FF8C42]/30"
                      : "text-[#888888] border border-transparent hover:bg-[#181818] hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {tab.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* SELECTED TAB CONTENT */}
        <div className="w-full min-h-[400px] bg-[#101010] border border-[#303030] rounded-xl p-5 sm:p-6">
          {selectedTab === "Sitemap Management" ? (
            <SitemapManagement />
          ) : selectedTab === "Robots.txt Management" ? (
            <RobotsManagement />
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export default SEOSettings;
