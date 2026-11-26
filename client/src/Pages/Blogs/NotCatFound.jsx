import React from "react";
import { Link } from "react-router-dom";
import { FiAlertCircle, FiRefreshCw, FiBookOpen } from "react-icons/fi";

const NotCatFound = () => {
  return (
    <div className="flex min-h-[500px] flex-col items-center justify-center bg-[#121212] px-5 py-12">
      {/* Icon */}
      <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#FF6B00]/20 bg-[#1E1E1E]">
        <div className="absolute inset-2 rounded-full border border-dashed border-[#FF6B00]/30" />

        <FiAlertCircle className="text-5xl text-[#FF6B00]" />
      </div>

      {/* Label */}
      <span className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#FF8C42]">
        Category Empty
      </span>

      {/* Heading */}
      <h2 className="mb-3 text-center text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
        No Blogs Found
      </h2>

      {/* Description */}
      <p className="mb-8 max-w-md text-center text-sm leading-7 text-[#B3B3B3] sm:text-base">
        This category doesn't have any blogs right now. Explore another category
        or come back later to discover new stories.
      </p>

      {/* Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to="/blogs"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-bold text-[#121212] transition duration-300 hover:bg-[#FF8C42] active:scale-95"
        >
          <FiBookOpen size={18} />
          Explore Blogs
        </Link>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#303030] bg-[#1E1E1E] px-6 py-3 text-sm font-semibold text-[#F5F5F5] transition duration-300 hover:border-[#FF6B00]/50 hover:bg-[#252525] hover:text-[#FF8C42]"
        >
          <FiRefreshCw size={17} />
          Refresh Page
        </button>
      </div>

      {/* Footer */}
      <div className="mt-12 flex items-center justify-center gap-3 text-xs text-[#858585]">
        <span className="h-px w-8 bg-[#303030]" />
        <span>Discover more with GLOBEGREEKS</span>
        <span className="h-px w-8 bg-[#303030]" />
      </div>
    </div>
  );
};

export default NotCatFound;
