import React, { useState, useEffect } from "react";
import api from "../../utils/api";
import { FaEye, FaFire } from "react-icons/fa";
import { Link } from "react-router-dom";
import AdContainer from "../Ads/AdContainer";

const TopBlogs = ({ trendingBlogs, formatCount }) => {
  return (
    <section className="w-full bg-[#121212] py-10 text-[#F5F5F5]">
      {/* Section Heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <FaFire className="shrink-0 text-2xl text-[#FF6B00]" />

          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Trending <span className="text-[#FF6B00]">Blogs</span>
            </h2>
            <p className="mt-1 text-sm text-[#B3B3B3]">Most viewed stories</p>
          </div>
        </div>

        <span className="text-xs text-[#858585]">Top 5</span>
      </div>

      <>
        <div className="flex flex-col gap-3">
          {[...trendingBlogs]
            .sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0))
            .slice(0, 5)
            .map((blog, index) => {
              const rank = index + 1;

              const rankColors = {
                1: "text-amber-400",
                2: "text-slate-300",
                3: "text-orange-500",
              };

              return (
                <Link
                  to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
                  key={blog._id}
                  className="group block min-w-0"
                >
                  <article className="flex min-w-0 items-center gap-3 rounded-xl border border-[#303030] bg-[#1E1E1E] p-3 transition-colors duration-300 hover:border-[#FF6B00]/50 sm:gap-4 sm:p-4">
                    {/* Simple Colored Number */}
                    <span
                      className={`w-6 shrink-0 text-center text-lg font-extrabold ${
                        rankColors[rank] || "text-[#858585]"
                      }`}
                    >
                      {String(rank).padStart(2, "0")}
                    </span>

                    {/* Blog Image */}
                    <div className="h-[68px] w-[76px] shrink-0 overflow-hidden rounded-lg bg-[#252525] sm:h-[76px] sm:w-[90px]">
                      <img
                        src={blog.img}
                        alt={blog.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Blog Details */}
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="truncate text-[11px] font-semibold text-[#FF8C42] sm:text-xs">
                        {blog.category}
                      </span>

                      <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-[#F5F5F5] transition-colors group-hover:text-[#FF8C42] sm:text-[15px]">
                        {blog.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#858585] sm:text-xs">
                        <span>
                          {new Date(blog.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>

                        <span className="inline-flex items-center gap-1">
                          <FaEye className="text-[#FF8C42]" />
                          {(formatCount(blog.viewsCount) ?? 0).toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
        </div>

        {/* Advertisement */}
        <div className="mt-8">
          <AdContainer />
        </div>
      </>
    </section>
  );
};

export default TopBlogs;
