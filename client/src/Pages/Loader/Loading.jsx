import React from "react";
import Loader from "react-js-loader";

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
      <Loader
        type="spinner-default"
        bgColor={
          typeof window !== "undefined" &&
          document.documentElement.classList.contains("dark")
            ? "#a5b4fc"
            : "#4f46e5"
        }
        color={
          typeof window !== "undefined" &&
          document.documentElement.classList.contains("dark")
            ? "#a5b4fc"
            : "#4f46e5"
        }
        size={80}
      />
    </div>
  );
};

export default Loading;
