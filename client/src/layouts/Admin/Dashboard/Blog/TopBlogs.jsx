import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";
import { FaEye, FaHeart, FaMedal } from "react-icons/fa";
import { toast } from "react-toastify";

const TopBlogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/all`,
        );
        setBlogs(res.data.blogs);
        toast.success("Successfully fetched 🔥 Top Performing Blogs.");
      } catch (error) {
        toast.error("Failed to fetched 🔥 Top Performing Blogs, try again.");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
        🔥 Top Performing Blogs
      </h2>

      <div className="space-y-4">
        {blogs
          .sort((a, b) => b.viewsCount - a.viewsCount)
          .slice(0, 5)
          .map((blog, index) => (
            <div
              key={blog._id}
              className="flex justify-between items-center p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <div className="text-xl">
                  {index === 0 && <FaMedal className="text-yellow-500" />}
                  {index === 1 && <FaMedal className="text-gray-400" />}
                  {index === 2 && <FaMedal className="text-orange-500" />}
                  {index > 2 && (
                    <span className="font-semibold text-gray-500 dark:text-gray-400">
                      #{index + 1}
                    </span>
                  )}
                </div>

                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    {blog.title}
                  </p>
                </div>
              </div>

              {/* Right Section */}
              <div className="flex items-center gap-6 text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-1">
                  <FaEye className="text-blue-500" />
                  <span>{blog.viewsCount}</span>
                </div>

                <div className="flex items-center gap-1">
                  <FaHeart className="text-red-500" />
                  <span>{blog.likesCount}</span>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default TopBlogs;
