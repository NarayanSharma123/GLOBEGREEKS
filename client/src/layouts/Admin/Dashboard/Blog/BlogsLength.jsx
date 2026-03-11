import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";
import { toast } from "react-toastify";

const BlogsLength = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/all`,
        );
        setBlogs(res.data.blogs);
        toast.success("Fetched Blog Length");
      } catch (error) {
        toast.error("Failed to fetched blog Length,Try again.");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-gradient-to-r from-purple-500 to-purple-700 dark:from-purple-600 dark:to-purple-900 text-white p-6 rounded-2xl shadow-lg w-54 text-center hover:scale-105 transition duration-300">
        <h3 className="text-lg font-semibold mb-2">Total Blogs</h3>
        <p className="text-4xl font-bold">{blogs.length}</p>
      </div>
    </div>
  );
};

export default BlogsLength;
