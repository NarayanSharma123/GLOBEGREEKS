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
      } catch (error) {
        toast.error("Failed to fetch Top Performing Blogs, try again.");
      }
    };

    fetchData();
  }, []);

  const topBlogs = [...blogs]
    .sort(
      (a, b) =>
        (b.viewsCount || 0) - (a.viewsCount || 0) ||
        (b.likesCount || 0) - (a.likesCount || 0),
    )
    .slice(0, 5);

  return (
    <div className="w-full min-w-0 bg-[#101010] border border-white/10 shadow-xl rounded-2xl p-4 sm:p-5 lg:p-6">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg sm:text-xl font-semibold text-white">
          Top Performing Blogs
        </h2>

        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Blogs ranked by views and likes
        </p>
      </div>

      {/* Blogs List */}
      <div className="space-y-3">
        {topBlogs.length > 0 ? (
          topBlogs.map((blog, index) => (
            <div
              key={blog._id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-3 sm:p-4 rounded-xl bg-[#181818] border border-white/5 hover:border-[#FF8C42]/30 hover:bg-[#1c1c1c] transition-all duration-300"
            >
              {/* Left Section */}
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {/* Ranking */}
                <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[#222222] border border-white/5">
                  {index === 0 && (
                    <FaMedal className="text-[#FF8C42] text-xl" />
                  )}

                  {index === 1 && <FaMedal className="text-gray-400 text-xl" />}

                  {index === 2 && (
                    <FaMedal className="text-[#CD7F32] text-xl" />
                  )}

                  {index > 2 && (
                    <span className="text-sm font-bold text-gray-400">
                      #{index + 1}
                    </span>
                  )}
                </div>

                {/* Blog Title */}
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm sm:text-base text-gray-100 break-words line-clamp-2">
                    {blog.title}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">{blog.category}</p>
                </div>
              </div>

              {/* Right Section */}
              <div className="flex items-center gap-5 sm:gap-6 pl-12 sm:pl-0 text-xs sm:text-sm">
                {/* Views */}
                <div className="flex items-center gap-2 text-gray-400">
                  <FaEye className="text-[#FF8C42]" />
                  <span className="font-medium tabular-nums">
                    {(blog.viewsCount || 0).toLocaleString("en-IN")}
                  </span>
                  <span className="text-gray-600 hidden sm:inline">Views</span>
                </div>

                {/* Likes */}
                <div className="flex items-center gap-2 text-gray-400">
                  <FaHeart className="text-[#FF6B00]" />
                  <span className="font-medium tabular-nums">
                    {(blog.likesCount || 0).toLocaleString("en-IN")}
                  </span>
                  <span className="text-gray-600 hidden sm:inline">Likes</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-gray-400 text-sm font-medium">No blogs found</p>

            <p className="text-gray-600 text-xs mt-1">
              Top performing blogs will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopBlogs;
