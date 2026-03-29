import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { useParams } from "react-router-dom";

import { FaEye, FaArrowRight, FaHeart } from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";

import AdContainer from "../../Ads/AdContainer";
import BlogNotFound from "./BlogNotFound";
import { toast } from "react-toastify";
import Loading2 from "../../Loader/Loading2";

const DetailedBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [viewAdded, setViewAdded] = useState(false);
  const [loading, setLoading] = useState(false);

  const isLoggedIn = Boolean(localStorage.getItem("jwt"));

  const { slug } = useParams();

  useEffect(() => {
    const FetchSingleBlogData = async () => {
      if (!slug) return;
      try {
        setLoading(true);
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/blog/${slug}`,
        );

        setBlogs(res.data);
        toast.success(
          `${res?.data?.title || "Blog"} data fetched successfully`,
        );
      } catch (error) {
        toast.error("Failed to fetch blog data, try again.");
      } finally {
        setLoading(false);
      }
    };
    FetchSingleBlogData();
  }, [slug]);

  useEffect(() => {
    const addView = async () => {
      if (!blogs?._id || viewAdded) return;

      try {
        await api.post(
          `${import.meta.env.VITE_BACKEND_URL}/blog/${blogs._id}/view`,
        );
        setViewAdded(true);
      } catch (error) {
        console.log("view error", error);
        toast.error("Something went wrong, try again later.");
      }
    };

    addView();
  }, [blogs._id, viewAdded]);

  const handleLike = async (e, blogId) => {
    e.preventDefault();
    e.stopPropagation();

    const previousState = { ...blogs };
    const currentLikes = blogs.likesCount || 0;

    const updatedBlog = {
      ...blogs,
      likesCount: blogs.isLiked
        ? Math.max(0, currentLikes - 1)
        : currentLikes + 1,
      isLiked: !blogs.isLiked,
    };

    setBlogs(updatedBlog);

    try {
      await api.post(`${import.meta.env.VITE_BACKEND_URL}/blog/${blogId}/like`);
      // toast.success("Something went wrong, try again later.");
    } catch (error) {
      console.log("like error", error);
      toast.error("Something went wrong, try again later.");
      setBlogs(previousState);
    }
  };

  const handleShare = async (e, blog) => {
    e.preventDefault();
    e.stopPropagation();

    const url = `${window.location.origin}/blogs/${blog.slug}`;

    try {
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

  if (loading)
    return (
      <div className="flex flex-1 w-full h-screen justify-center bg-[#FFC0C7] dark:bg-[#3B1F24] items-center">
        <Loading2 />
      </div>
    );

  const paragraphs = blogs.content
    ?.split("\r\n\r\n")
    .map((para) => para.trim());

  const totalparagraph = paragraphs?.length || 0;
  const limit = isLoggedIn ? totalparagraph : Math.ceil(totalparagraph * 0.55);
  const limitParas = paragraphs?.slice(0, limit);

  return (
    <div className="pt-32 bg-white dark:bg-[#020617] min-h-screen">
      <div className="max-w-5xl mx-auto px-4">
        <div className="w-full rounded-2xl shadow-lg overflow-hidden">
          <img src={blogs.img} alt={blogs.title} className="w-full h-auto" />
        </div>

        <div className="mt-6 flex justify-between items-center">
          <span className="bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 px-3 py-1 rounded-md text-sm font-medium">
            {blogs.category}
          </span>
          <div className="mt-4 flex flex-col text-[15px] text-gray-500 dark:text-gray-300">
            <div className="flex text-lg w-full justify-between gap-5">
              <span className="flex items-center gap-1">
                <FaEye /> {blogs.viewsCount}
              </span>

              <span
                className="flex items-center gap-1 cursor-pointer"
                onClick={(e) => handleLike(e, blogs._id)}
              >
                <FaHeart
                  className={blogs.isLiked ? "text-red-500" : "text-gray-400"}
                />
                {blogs.likesCount}
              </span>

              <span
                className="flex items-center gap-1 cursor-pointer"
                onClick={(e) => handleShare(e, blogs)}
              >
                <FaShareNodes />
              </span>
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-bold mt-4 text-gray-900 dark:text-gray-200 wrap-break-word">
          {blogs.title}
        </h1>

        <div className="flex items-center gap-4 text-gray-500 dark:text-gray-300 text-sm mt-3">
          <span>
            Updated on {new Date(blogs.createdAt).toLocaleDateString("en-IN")}
          </span>
        </div>
      </div>

      <div className="relative max-w-3xl mx-auto px-4 mt-10 text-gray-700 dark:text-gray-400 leading-8 text-lg whitespace-pre-line break-words">
        {limitParas?.map((para, index) => {
          const isLast = index === limitParas.length - 1;

          return (
            <React.Fragment key={index}>
              <p
                className={`mb-6 text-justify ${
                  !isLoggedIn && isLast ? "blur-sm select-none" : ""
                }`}
              >
                {para}
              </p>

              {(index + 1) % 5 === 0 && (
                <div className="my-10">
                  <AdContainer />
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* 🔒 Overlay for guest users */}
        {!isLoggedIn && (
          <div
            className="absolute bottom-0 left-0 w-full h-44 
    bg-gradient-to-t 
    from-white via-white/95 to-white/80
    dark:from-gray-950 dark:via-gray-900/95 dark:to-gray-900/80
    flex flex-col items-center justify-end pb-6 px-4 text-center
    z-10"
          >
            <p className="text-gray-900 dark:text-white font-semibold mb-2 text-lg tracking-tight">
              🔒 Unlock the full article
            </p>

            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 max-w-xs leading-relaxed">
              You're viewing a preview. Log in to continue reading without
              limits.
            </p>

            <button
              onClick={() => (window.location.href = "/user/login")}
              className="cursor-pointer bg-gradient-to-r from-blue-600 to-indigo-600 
        hover:from-blue-700 hover:to-indigo-700
        text-white px-6 py-2.5 rounded-full font-medium 
        shadow-md hover:shadow-lg 
        transition-all duration-300"
            >
              Continue Reading →
            </button>
          </div>
        )}
      </div>

      {/* Tags */}
      <div
        className={`max-w-3xl mx-auto px-4 ${!isLoggedIn ? "mt-40" : "mt-12"}`}
      >
        <h3 className="font-semibold text-lg dark:text-gray-200 mb-4">Tags</h3>
        <div className="flex flex-wrap gap-3">
          {blogs.tags?.map((tag, index) => (
            <span
              key={index}
              className="bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300 px-3 py-1 rounded-md text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Ad */}
      <div className="max-w-4xl mx-auto px-4 mt-12">
        <AdContainer />
      </div>
      <br />
    </div>
  );
};

export default DetailedBlog;
