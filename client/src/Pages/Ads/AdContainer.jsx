import React from "react";

const AdContainer = () => {
  return (
    <aside
      className="ad-container my-6 w-full max-w-full bg-transparent border border-gray-300 dark:border-gray-700 rounded-lg flex flex-col justify-center items-center text-sm text-gray-500 dark:text-gray-400 relative overflow-hidden"
      style={{ minHeight: "120px" }}
    >
      {/* Fake loading ad feel */}
      <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-gray-200/40 to-transparent dark:via-gray-700/40"></div>

      <div className="relative z-10 text-center">
        <p className="uppercase tracking-widest text-xs text-gray-400 dark:text-gray-500 mb-1">
          Advertisement
        </p>
        <p>Your ad could be here</p>
        <p className="text-xs mt-1 opacity-70">Loading ad content...</p>
      </div>
    </aside>
  );
};

export default AdContainer;
