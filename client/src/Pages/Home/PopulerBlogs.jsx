import React, { useState, useEffect } from "react";
import api from "../../utils/api";
import { FaEye, FaArrowRight, FaHeart, FaCrown } from "react-icons/fa";
import { BiLike, BiSolidLike } from "react-icons/bi";
import { MdModeComment } from "react-icons/md";
import { Link } from "react-router-dom";
import AdContainer from "../Ads/AdContainer";
import { FaShareNodes } from "react-icons/fa6";

import Loader from "react-js-loader";
import { toast } from "react-toastify";
import Loading2 from "../Loader/Loading2";

const PopulerBlogs = () => {
  const [populerBlogs, setPopulerBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const isLoggedIn = Boolean(localStorage.getItem("jwt"));

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const res = await api.get(`${import.meta.env.VITE_BACKEND_URL}/blog`);

        setPopulerBlogs(res.data.populerBlogs);
        toast.success("Successfully Fetched Popular Blogs Data.");
      } catch (error) {
        toast.error(
          "Failed to load Popular Blogs Data, page refresh and try again",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const handleLike = async (e, blogId) => {
    e.preventDefault();
    e.stopPropagation();

    const token = localStorage.getItem("jwt");

    const previousState = [...populerBlogs];

    const updatedBlogs = populerBlogs.map((blog) =>
      blog._id === blogId
        ? {
            ...blog,
            likesCount: blog.isLiked
              ? blog.likesCount - 1
              : blog.likesCount + 1,
            isLiked: !blog.isLiked,
          }
        : blog,
    );

    setPopulerBlogs(updatedBlogs);

    try {
      await api.post(`${import.meta.env.VITE_BACKEND_URL}/blog/${blogId}/like`);
    } catch (error) {
      toast.error("Something went wrong, try again later.");
      setPopulerBlogs(previousState);
    }
  };

  const handleShare = async (e, blog) => {
    e.preventDefault();
    e.stopPropagation();

    const url = `${window.location.origin}/blogs/${blog.slug}`;

    try {
      // copy link
      await navigator.clipboard.writeText(url);

      if (navigator.share) {
        await navigator.share({
          title: blog.title,
          text: blog.content.substring(0, 80),
          url: url,
        });
      } else {
        toast.success("Link copied to clipboard!");
      }
    } catch (error) {
      toast.error("Something went wrong, try again later.");
    }
  };

  return (
    <div className="w-full pt-12 pb-16 bg-[#96D4D4] dark:bg-[#1F3A3A]">
      {/* Section Title */}
      <div className="flex justify-center mb-8">
        <h1
          className="inline-block font-bold text-3xl text-gray-900 
px-6 py-2 rounded-xl bg-white/40 backdrop-blur-sm shadow-sm

dark:text-gray-100 dark:bg-white/10 dark:shadow-md"
        >
          Readers’ Choice
        </h1>
      </div>

      {/* Single Compact Premium Card */}
      <div className="w-full flex flex-col sm:flex-row flex-wrap sm:justify-evenly gap-7 items-center">
        {!loading ? (
          <>
            {[...populerBlogs]
              .sort((a, b) => b.likesCount - a.likesCount)
              .slice(0, 9)
              .map((blog) => {
                return (
                  <Link
                    to={
                      isLoggedIn && blog?.slug
                        ? `/blogs/${blog.slug}`
                        : "/user/login"
                    }
                    key={blog._id}
                  >
                    <div className="sm:w-[300px] w-[270px] md:w-[350px] mb-2 bg-white dark:bg-[#1E293B] rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
                      {/* Image */}
                      <div className="w-full overflow-hidden relative">
                        <img
                          src={blog.img}
                          alt={blog.title}
                          className="w-full h-auto max-h-60 object-contain hover:scale-105 transition duration-300"
                        />

                        {/* Popular Badge */}
                        <div
                          className="absolute top-3 left-3 inline-flex items-center gap-2
      bg-neutral-900 text-yellow-400 border border-yellow-400
      dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-500
      px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide"
                        >
                          <FaCrown />
                          Popular
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        {/* Category + Date */}
                        <div className="flex justify-between items-center text-[11px] text-gray-900 dark:text-gray-100">
                          <span className="bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 px-2 py-1 rounded-md font-medium">
                            {blog.category}
                          </span>
                          <span>
                            {" "}
                            {new Date(blog.createdAt).toLocaleDateString(
                              "en-IN",
                            )}
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="mt-3 text-base font-semibold text-gray-900 dark:text-gray-100 leading-snug">
                          {blog.title}
                        </h2>

                        {/* Description */}
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {blog.content}
                        </p>

                        {/* Stats */}
                        <div className="mt-4 flex flex-col text-[15px] text-gray-500 dark:text-gray-300">
                          <div className="flex w-full justify-between">
                            {/* Views */}
                            <span className="flex items-center gap-1">
                              <FaEye /> {blog.viewsCount}
                            </span>

                            {/* Like */}
                            <span
                              className="flex items-center gap-1 cursor-pointer"
                              onClick={(e) => handleLike(e, blog._id)}
                            >
                              <FaHeart
                                className={
                                  blog.isLiked
                                    ? "text-red-500"
                                    : "text-gray-400"
                                }
                              />
                              {blog.likesCount}
                            </span>

                            <span
                              className="flex items-center gap-1 cursor-pointer"
                              onClick={(e) => handleShare(e, blog)}
                            >
                              <FaShareNodes />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            <AdContainer />
          </>
        ) : (
          <>
            <Loading2 />
          </>
        )}
      </div>
    </div>
  );
};

export default PopulerBlogs;
