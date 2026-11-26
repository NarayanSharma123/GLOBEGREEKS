import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";
import { toast } from "react-toastify";
import {
  FiFileText,
  FiEye,
  FiHeart,
  FiTrendingUp,
  FiBarChart2,
} from "react-icons/fi";

const Summary = () => {
  const [summary, setSummary] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/dashboard-summary`,
        );
        setSummary(res.data);
        console.log(res.data);
        console.log("Total views: ", res.data.totalViews);
        console.log("Total likes: ", res.data.totalLikes);
        console.log("Total blogs: ", res.data.totalBlogs);
        console.log("avg views: ", res.data.avgViews);
        console.log("avg likes: ", res.data.avgLikes);

        toast.success("Fetched all 📊 Overall Engagement Summary");
      } catch (error) {
        console.log(
          "Summary error: ",
          error?.response?.data?.message || error?.message,
        );
        toast.error("Failed to load 📊 Overall Engagement Summary, Try again.");
      }
    };

    fetchData();
  }, []);

  const summaryCards = [
    {
      title: "Total Blogs",
      value: summary?.totalBlogs,
      icon: FiFileText,
      description: "Published blog content",
    },
    {
      title: "Total Views",
      value: summary?.totalViews,
      icon: FiEye,
      description: "Overall blog views",
    },
    {
      title: "Total Likes",
      value: summary?.totalLikes,
      icon: FiHeart,
      description: "Total audience likes",
    },
    {
      title: "Avg Likes / Blog",
      value: summary?.avgLikes,
      icon: FiTrendingUp,
      description: "Average likes per blog",
    },
    {
      title: "Avg Views / Blog",
      value: summary?.avgViews,
      icon: FiBarChart2,
      description: "Average views per blog",
    },
  ];

  return (
    <div className="w-full min-w-0 mt-6 sm:mt-8">
      {/* Section Header */}
      <div className="mb-5 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-[#FF8C42]/10 border border-[#FF8C42]/20">
            <FiBarChart2 className="text-[#FF8C42] text-xl" />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white">
              Overall Engagement Summary
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              A quick overview of your blog performance
            </p>
          </div>
        </div>

        <div className="w-16 h-1 bg-gradient-to-r from-[#FF8C42] to-[#FF6B00] rounded-full mt-4" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="group relative min-w-0 overflow-hidden bg-[#101010] border border-white/10 rounded-2xl p-4 sm:p-5 shadow-lg hover:border-[#FF8C42]/40 hover:bg-[#141414] transition-all duration-300"
            >
              {/* Background Glow */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#FF8C42]/5 rounded-full blur-2xl group-hover:bg-[#FF8C42]/10 transition-all duration-300" />

              {/* Card Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <p className="text-xs sm:text-sm text-gray-400 font-medium">
                    {card.title}
                  </p>

                  <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-xl bg-[#FF8C42]/10 border border-[#FF8C42]/20 group-hover:bg-[#FF8C42]/15 transition-colors">
                    <Icon className="text-[#FF8C42] text-lg" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight break-words tabular-nums">
                  {typeof card.value === "number"
                    ? card.value.toLocaleString("en-IN")
                    : (card.value ?? 0)}
                </h3>

                <p className="text-[11px] sm:text-xs text-gray-500 mt-2">
                  {card.description}
                </p>
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#FF8C42]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Summary;
