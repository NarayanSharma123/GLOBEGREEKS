import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaEdit, FaEye, FaHeart, FaTags } from "react-icons/fa";
import { MdDeleteForever, MdCategory } from "react-icons/md";
import api from "../../../utils/api";
import { toast } from "react-toastify";
import Loading from "../../../Pages/Loader/Loading";

const Blogs = () => {
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/all`,
        );
        setBlogs(res.data.blogs);
        toast.success("Blog Fetched Successfully!");
      } catch (error) {
        toast.error(
          "Unable to load blogs right now. Please refresh the page or try again later.",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const deleteBlogsByAdmin = async (id) => {
    try {
      const confirmDeleteBlog = window.confirm(
        "Are you sure you want to delete this blog?",
      );
      if (!confirmDeleteBlog) return;

      const res = await api.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/delete/${id}`,
      );
      setBlogs((prevBlog) => prevBlog.filter((blog) => blog._id !== id));
      toast.success("Blog deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete the blog. Please try again.");
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="w-full bg-white dark:bg-gray-900 shadow-xl rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div
        className="grid grid-cols-[120px_2fr_150px_120px_1.5fr_80px] 
      bg-gray-100 dark:bg-gray-800 
      text-gray-700 dark:text-gray-200 
      text-sm font-semibold"
      >
        <div className="p-4 border-r border-gray-200 dark:border-gray-700">
          Image
        </div>
        <div className="p-4 border-r border-gray-200 dark:border-gray-700">
          Title
        </div>
        <div className="p-4 border-r border-gray-200 dark:border-gray-700">
          Category
        </div>
        <div className="p-4 border-r border-gray-200 dark:border-gray-700">
          Stats
        </div>
        <div className="p-4 border-r border-gray-200 dark:border-gray-700">
          Tags
        </div>
        <div className="p-4 text-right">Actions</div>
      </div>

      {/* BLOGS LIST */}
      {blogs && blogs.length > 0 ? (
        [...blogs]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .map((blog) => {
            let tagArray = [];

            if (Array.isArray(blog.tags)) {
              tagArray = blog.tags;
            } else if (typeof blog.tags === "string") {
              tagArray = blog.tags.split(",");
            }

            return (
              <div
                key={blog._id}
                className="grid grid-cols-[120px_2fr_150px_120px_1.5fr_80px]
              text-sm items-stretch 
              border-t border-gray-200 dark:border-gray-700
              hover:bg-gray-50 dark:hover:bg-gray-800
              transition"
              >
                {/* Image */}
                <div className="p-4 border-r border-gray-200 dark:border-gray-700 flex items-center justify-center">
                  <img
                    src={blog.img}
                    alt={blog.title}
                    className="w-20 h-16 object-cover rounded-lg shadow"
                  />
                </div>

                {/* Title + Description */}
                <div className="p-4 border-r border-gray-200 dark:border-gray-700 min-w-0">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100 truncate">
                    {blog.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 w-full text-xs mt-1 line-clamp-3">
                    {blog.content}
                  </p>
                </div>

                {/* Category */}
                <div className="p-4 border-r border-gray-200 dark:border-gray-700 flex items-center gap-2">
                  <MdCategory className="text-gray-600 dark:text-gray-300" />
                  <span className="truncate text-gray-700 dark:text-gray-200">
                    {blog.category}
                  </span>
                </div>

                {/* Stats */}
                <div className="p-4 border-r border-gray-200 dark:border-gray-700 flex flex-col justify-center gap-1">
                  <span className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                    <FaEye /> {blog.viewsCount}
                  </span>
                  <span className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                    <FaHeart /> {blog.likesCount}
                  </span>
                </div>

                {/* Tags */}
                <div className="p-4 border-r border-gray-200 flex dark:border-gray-700 min-w-0">
                  <div className="flex flex-wrap gap-2">
                    {tagArray.length > 0 ? (
                      [...tagArray].slice(0, 3).map((tag, i) => (
                        <>
                          <span
                            key={i}
                            className="px-2 py-1 text-xs 
                        bg-gray-200 dark:bg-gray-700 
                        text-gray-700 dark:text-gray-200 
                        rounded-md"
                          >
                            #{tag}
                          </span>
                          <span>...</span>
                        </>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        No Tags
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-4 flex justify-end items-center gap-2">
                  <button
                    className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 cursor-pointer text-lg"
                    onClick={() => navigate(`/admin/blogs/edit/${blog._id}`)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 cursor-pointer text-xl"
                    onClick={() => deleteBlogsByAdmin(blog._id)}
                  >
                    <MdDeleteForever />
                  </button>
                </div>
              </div>
            );
          })
      ) : (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          No Blogs Found.
        </div>
      )}
    </div>
  );
};

export default Blogs;
