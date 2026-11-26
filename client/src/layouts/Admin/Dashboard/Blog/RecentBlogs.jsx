import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";
import { toast } from "react-toastify";

const RecentBlogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/all`,
        );
        setBlogs(res.data.blogs);
      } catch (error) {
        toast.error("Failed to fetch recent blog data. Try again.");
      }
    };

    fetchData();
  }, []);

  const recentBlogs = [...blogs]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="w-full min-w-0 bg-[#101010] border border-white/10 shadow-lg rounded-2xl p-4 sm:p-5 lg:p-6 mt-5 lg:mt-0">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Recent Blogs
          </h2>

          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Latest published and created blogs
          </p>
        </div>

        <span className="text-xs font-semibold text-[#FF8C42] bg-[#FF8C42]/10 border border-[#FF8C42]/20 px-3 py-1.5 rounded-full whitespace-nowrap">
          {recentBlogs.length} Blogs
        </span>
      </div>

      {/* Blogs List */}
      <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
        {recentBlogs.length > 0 ? (
          recentBlogs.map((blog) => (
            <div
              key={blog._id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 bg-[#181818] border border-white/5 p-3 sm:p-4 rounded-xl hover:border-[#FF8C42]/30 hover:bg-[#1c1c1c] transition-all duration-300"
            >
              {/* Blog Details */}
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm sm:text-base text-gray-100 break-words line-clamp-2">
                  {blog.title}
                </p>

                <span className="inline-flex items-center mt-2 text-xs font-medium text-[#FF8C42] bg-[#FF8C42]/10 border border-[#FF8C42]/20 px-2.5 py-1 rounded-md">
                  {blog.category}
                </span>
              </div>

              {/* Created Date */}
              <span className="text-xs text-gray-400 bg-[#222222] border border-white/5 px-3 py-1.5 rounded-lg whitespace-nowrap self-start sm:self-auto">
                {new Date(blog.createdAt).toLocaleDateString("en-IN", {
                  month: "short",
                  year: "numeric",
                  day: "numeric",
                })}
              </span>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-gray-400 text-sm font-medium">No blogs found</p>

            <p className="text-gray-600 text-xs mt-1">
              Recently created blogs will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentBlogs;
