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
        toast.success("Successfully fetched recent blogs data.");
      } catch (error) {
        toast.error("Failed to fetched recent blog data,Try again.");
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="bg-white dark:bg-gray-900 h-62 shadow-lg rounded-2xl p-6 lg:w-[450px] max-w-2xl mx-auto mt-10">
        <h2 className="text-xl font-bold mb-4 text-gray-700 dark:text-gray-200">
          Recent Blogs
        </h2>

        <div className="space-y-4 overflow-auto h-[83%]">
          {[...blogs]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5)
            .map((blog) => (
              <div
                key={blog._id}
                className="flex justify-between items-center bg-gray-50 dark:bg-gray-800 p-4 rounded-xl gap-4 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-100 wrap-break-word max-w-xs">
                    {blog.title}
                  </p>
                  <p className="text-sm rounded flex justify-center items-center w-fit bg-gradient-to-r from-teal-500 to-teal-700 dark:from-teal-600 dark:to-teal-900 text-white p-1">
                    {blog.category}
                  </p>
                </div>

                <span className="text-sm text-gray-400 dark:text-gray-500">
                  {new Date(blog.createdAt).toLocaleDateString("en-IN", {
                    month: "short",
                    year: "numeric",
                    day: "numeric",
                  })}
                </span>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default RecentBlogs;
