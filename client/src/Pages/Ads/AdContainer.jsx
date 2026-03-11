import React from "react";

const AdContainer = () => {
  return (
    <aside
      className="ad-container my-6 w-full max-w-full bg-gray-100 border border-gray-300 rounded-lg flex justify-center items-center text-gray-500 text-sm"
      style={{ minHeight: "100px" }}
    >
      {/* Google AdSense ya koi bhi ad code yaha */}
      Your Ad will appear here
    </aside>
  );
};

export default AdContainer;
