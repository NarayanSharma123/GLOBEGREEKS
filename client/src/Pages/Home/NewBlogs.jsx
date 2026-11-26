import React, { useState, useEffect } from "react";
import api from "../../utils/api";
import { FaEye, FaHeart, FaBolt, FaUser, FaArrowUp } from "react-icons/fa";

import { Link } from "react-router-dom";
import AdContainer from "../Ads/AdContainer";
import { FaShareNodes } from "react-icons/fa6";

import { toast } from "react-toastify";
import Loading2 from "../Loader/MainLoader";
import { FiClock } from "react-icons/fi";

const NewBlogs = ({ handleLike, handleShare, newBlogs, formatCount }) => {
  return (
    <div className="w-full pb-16">
      {/* Section Heading */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
            <FiClock className="text-sm" />
            <span>Freshly Published</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Latest <span className="text-[#FF6B00]">Blogs</span>
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#B3B3B3] sm:text-base">
            Fresh stories, just for you.
          </p>
        </div>

        <Link
          to="/blogs"
          className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-[#303030] bg-[#1E1E1E] px-4 py-2.5 text-sm font-semibold text-[#F5F5F5] transition-all duration-300 hover:border-[#FF6B00] hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
        >
          <span>Explore All Blogs</span>

          <FaArrowUp className="text-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Latest Blogs Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[...newBlogs]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 6)
          .map((blog) => (
            <Link
              to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
              key={blog._id}
              className="group min-w-0"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#303030] bg-[#1E1E1E] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/60 hover:shadow-lg hover:shadow-black/30">
                {/* Image */}
                <div className="relative h-44 w-full shrink-0 overflow-hidden bg-[#252525]">
                  <img
                    src={blog.img}
                    alt={blog.title || "Blog cover"}
                    loading="lazy"
                    className="h-full w-full object-cover transition-all ease-in-out duration-500 group-hover:scale-105"
                  />

                  {/* Category Badge */}
                  {blog.category && (
                    <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-md bg-[#FF6B00] px-2.5 py-1 text-xs font-semibold text-[#121212]">
                      {blog.category}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4">
                  {/* Date */}
                  <span className="text-xs text-[#858585]">
                    {new Date(blog.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>

                  {/* Title */}
                  <h2 className="mt-2 line-clamp-2 min-h-[3rem] text-sm font-semibold leading-6 text-[#F5F5F5] transition-colors group-hover:text-[#FF8C42]">
                    {blog.title}
                  </h2>

                  {/* Author */}
                  <div className="mt-4 flex min-w-0 items-center gap-2 text-sm text-[#B3B3B3]">
                    <FaUser className="shrink-0 text-[#FF8C42]" />

                    <span className="truncate">
                      {blog?.user?.fullname ||
                        blog?.user?.username ||
                        "GlobeGreeks Author"}
                    </span>
                  </div>

                  {/* Social Stats */}
                  <div className="mt-auto mt-5 flex items-center justify-between gap-3 border-t border-[#303030] pt-4">
                    {/* Views */}
                    <span
                      className="inline-flex items-center gap-1.5 text-sm text-[#858585]"
                      title="Views"
                    >
                      <FaEye className="text-[#FF8C42]" />
                      {formatCount(blog.viewsCount) || 0}
                    </span>

                    {/* Likes */}
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-md text-sm text-[#B3B3B3] transition hover:text-[#FF8C42]"
                      aria-label={`Like ${blog.title}`}
                      onClick={(e) => handleLike(e, blog._id)}
                    >
                      <FaHeart
                        className={
                          blog.isLiked ? "text-[#FF8C42]" : "text-[#858585]"
                        }
                      />
                      {formatCount(blog.likesCount) || 0}
                    </button>

                    {/* Share */}
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#303030] text-[#B3B3B3] transition hover:border-[#FF6B00] hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                      onClick={(e) => handleShare(e, blog)}
                      aria-label={`Share ${blog.title}`}
                    >
                      <FaShareNodes />
                    </button>
                  </div>
                </div>
              </article>
            </Link>
          ))}
      </div>

      {/* Advertisement */}
      <div className="mt-8 w-full">
        <AdContainer />
      </div>
    </div>
  );
};

export default NewBlogs;
