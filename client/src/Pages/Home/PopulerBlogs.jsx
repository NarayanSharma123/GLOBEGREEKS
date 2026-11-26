import React, { useState, useEffect } from "react";
import api from "../../utils/api";
import { FaEye, FaArrowRight, FaHeart, FaCrown, FaUser } from "react-icons/fa";
import { BiLike, BiSolidLike } from "react-icons/bi";
import { MdModeComment } from "react-icons/md";
import { Link } from "react-router-dom";
import AdContainer from "../Ads/AdContainer";
import { FaShareNodes } from "react-icons/fa6";

import Loader from "react-js-loader";
import { toast } from "react-toastify";
import Loading2 from "../Loader/MainLoader";
import { FiArrowUp } from "react-icons/fi";

const PopulerBlogs = ({
  handleShare,
  handleLike,
  populerBlogs,
  formatCount,
}) => {
  return (
    <section className="w-full bg-[#121212] text-[#F5F5F5]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
              <FaCrown />
              Loved by Readers
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Readers’ <span className="text-[#FF6B00]">Choice</span>
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#B3B3B3] sm:text-base">
              Stories readers love, like, and keep coming back to.
            </p>
          </div>

          <Link
            to="/blogs"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#303030] px-4 py-2.5 text-sm font-semibold text-[#F5F5F5] transition hover:border-[#FF6B00] hover:text-[#FF8C42]"
          >
            Explore all blogs
            <FiArrowUp className="text-lg" />
          </Link>
        </div>

        {/* Blog Cards */}
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...populerBlogs]
              .sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0))
              .slice(0, 6)
              .map((blog) => (
                <article
                  key={blog._id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#1E1E1E] transition duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/60 hover:shadow-[0_12px_35px_rgba(255,107,0,0.08)]"
                >
                  {/* Image */}
                  <Link
                    to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
                    className="relative block h-52 overflow-hidden bg-[#252525]"
                  >
                    <img
                      src={blog.img}
                      alt={blog.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

                    {/* Category */}
                    <span className="absolute top-3 left-3 rounded-md bg-[#FF6B00] px-2.5 py-1 text-xs font-semibold text-[#121212]">
                      {blog.category}
                    </span>
                  </Link>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    {/* Date */}
                    <p className="text-xs text-[#858585]">
                      {new Date(blog.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>

                    {/* Title */}
                    <Link
                      to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
                      className="mt-3 block"
                    >
                      <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#F5F5F5] transition group-hover:text-[#FF8C42]">
                        {blog.title}
                      </h3>
                    </Link>

                    {/* Description */}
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
              ))}
          </div>

          <div className="mt-8">
            <AdContainer />
          </div>
        </>
      </div>
    </section>
  );
};

export default PopulerBlogs;
