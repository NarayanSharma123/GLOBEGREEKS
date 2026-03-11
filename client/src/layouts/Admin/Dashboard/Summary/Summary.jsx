import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../../utils/api";
import { toast } from "react-toastify";

const Summary = () => {
  const [summary, setSummary] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/dashboard-summary`,
        );
        setSummary(res.data);
        toast.success("Fetched all 📊 Overall Engagement Summary");
      } catch (error) {
        toast.error("Failed to load 📊 Overall Engagement Summary, Try again.");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="mt-6 p-6">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100">
        📊 Overall Engagement Summary
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* Total Blogs */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 hover:shadow-lg transition dark:shadow-gray-900/40">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Total Blogs
          </p>
          <h3 className="text-3xl font-bold text-indigo-600 mt-2">
            {summary?.totalBlogs}
          </h3>
        </div>

        {/* Total Views */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 hover:shadow-lg transition dark:shadow-gray-900/40">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Total Views
          </p>
          <h3 className="text-3xl font-bold text-blue-600 mt-2">
            {summary?.totalViews}
          </h3>
        </div>

        {/* Total Likes */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 hover:shadow-lg transition dark:shadow-gray-900/40">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Total Likes
          </p>
          <h3 className="text-3xl font-bold text-red-500 mt-2">
            {summary?.totalLikes}
          </h3>
        </div>

        {/* Avg Likes */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 hover:shadow-lg transition dark:shadow-gray-900/40">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Avg Likes / Blog
          </p>
          <h3 className="text-3xl font-bold text-pink-500 mt-2">
            {summary?.avgLikes}
          </h3>
        </div>

        {/* Avg Views */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 hover:shadow-lg transition dark:shadow-gray-900/40">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Avg Views / Blog
          </p>
          <h3 className="text-3xl font-bold text-green-600 mt-2">
            {summary?.avgViews}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Summary;
