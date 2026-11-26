import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";
import { toast } from "react-toastify";
import { FiHeart } from "react-icons/fi";

const TotalLikes = () => {
  const [totalLikes, setTotalLikes] = useState(0);

  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/total-likes`,
        );
        setTotalLikes(res.data.totalLikes);
      } catch (error) {
        toast.error("Failed to load Total likes. Please try again.");
      }
    };

    fetchLikes();
  }, []);

  return (
    <div className="w-full flex justify-center mt-5 sm:mt-8">
      <div className="relative overflow-hidden w-full max-w-sm bg-[#101010] border border-white/10 text-white p-5 sm:p-6 rounded-2xl shadow-lg hover:border-[#FF8C42]/40 transition-all duration-300 group">
        {/* Background Decoration */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#FF8C42]/10 rounded-full blur-3xl group-hover:bg-[#FF8C42]/20 transition-all duration-500" />

        <div className="relative flex items-center justify-between gap-4">
          {/* Content */}
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-medium text-gray-400 mb-3">
              Total Likes
            </h3>

            <p className="text-3xl sm:text-4xl font-bold text-white tabular-nums">
              {totalLikes.toLocaleString("en-IN")}
            </p>

            <p className="text-xs text-gray-500 mt-2">
              Total likes received on blogs
            </p>
          </div>

          {/* Icon */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 flex items-center justify-center rounded-xl bg-[#FF8C42]/10 border border-[#FF8C42]/20 text-[#FF8C42] group-hover:bg-[#FF8C42] group-hover:text-black transition-all duration-300">
            <FiHeart size={25} />
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#FF8C42] to-[#FF6B00] opacity-70" />
      </div>
    </div>
  );
};

export default TotalLikes;
