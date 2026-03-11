import React from "react";
import Loader from "react-js-loader";

const Loading2 = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 ">
      <Loader
        type="box-rectangular"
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
      <p className="mt-4 text-gray-600 dark:text-gray-300 text-sm">
        Loading data, please wait...
      </p>
    </div>
  );
};

export default Loading2;
