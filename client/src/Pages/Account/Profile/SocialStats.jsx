import React from "react";
import { FaRegNewspaper, FaHeart, FaRegComment } from "react-icons/fa";
import { FiEye } from "react-icons/fi";

const SocialStats = ({ likes, views, count }) => {
  const stats = [
    { icon: FaRegNewspaper, count: count, title: "Total Blogs" },
    { icon: FaHeart, count: likes.length, title: "Total Likes" },
    // { icon: FaRegComment, count: 12229999, title: "Total Comments" },
    { icon: FiEye, count: views.length, title: "Total Views" },
  ];

  const formatCount = (count) => {
    if (count >= 1_000_000_000_000) {
      return `${(count / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "")}T`;
    }
    if (count >= 1_000_000_000) {
      return `${(count / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
    }
    if (count >= 1_000_000) {
      return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    }
    if (count >= 1_000) {
      return `${(count / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
    }
    return count.toString();
  };

  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-[#202833] bg-gradient-to-r from-[#0B0E11] via-[#0A0D10] to-[#0B0E11] p-4 sm:p-5">
      <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-[#FF6B00]/5 blur-[70px]" />

      <div className="grid grid-cols-1 sm:grid-cols-3">
        {stats.map(({ icon: Icon, count, title }, index) => (
          <div
            key={title}
            className={`relative flex min-w-0 items-center gap-3 px-3 py-4 sm:gap-4 sm:px-5 md:py-3 ${
              index !== 2
                ? "border-b sm:border-b-0 sm:border-r border-[#252A30]"
                : ""
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/10">
              <Icon className="text-xl text-[#FF6B00]" />
            </div>

            <div className="min-w-0">
              <p className="text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
                {formatCount(count)}
              </p>
              <p className="mt-1 text-xs text-[#B3B3B3] sm:text-sm">{title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SocialStats;
