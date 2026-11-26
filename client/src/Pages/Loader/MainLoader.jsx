import React from "react";

const MainLoader = () => {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center bg-[#121212]">
      <div className="flex flex-col items-center">
        {/* Minimal Loader */}
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-[3px] border-[#303030]" />

          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-[#FF6B00]" />
        </div>

        {/* Brand Name */}
        <p className="mt-5 text-sm font-semibold tracking-wide text-[#F5F5F5]">
          Globe<span className="text-[#FF6B00]">Greeks</span>
        </p>

        {/* Loading Text */}
        <p className="mt-2 text-xs text-[#858585]">Loading content...</p>
      </div>
    </div>
  );
};

export default MainLoader;
