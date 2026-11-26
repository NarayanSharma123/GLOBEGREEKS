import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaRegComment,
  FaRegEye,
  FaRegCalendarAlt,
  FaRegEdit,
  FaRegTrashAlt,
  FaRegCopy,
  FaRegHeart,
  FaHeart,
  FaPlusCircle,
} from "react-icons/fa";
import { FiMoreHorizontal, FiPlus } from "react-icons/fi";
import { FaShareNodes } from "react-icons/fa6";

const MyBlogs = ({ blogs, handleShare, handleDeleteBlogByUser }) => {
  const [activeMenu, setActiveMenu] = useState(null);

  const navigate = useNavigate();

  const sortedBlogs = [...blogs].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  const formatCount = (count) => {
    if (count >= 1_000_000_000_000) {
      return `${(count / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "")}T`;
    }

    if (count >= 1_000_000_000) {
      return `${(count / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
    }

    if (count >= 1_000_000) {
      return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    }

    if (count >= 1_000) {
      return `${(count / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
    }

    return count;
  };

  const handleCopyLink = async (e, blog) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveMenu(null);

    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/blogs/${blog?._id}`,
      );
    } catch {
      // Copy functionality may require a secure browser context.
    }
  };

  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-[#252B33] bg-[#070B10] shadow-xl shadow-black/20 p-4 pb-19 sm:p-6 lg:p-7 lg:pb-20">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF6B00]/5 blur-[110px]" />

      {/* Header */}
      <div className="relative mb-6 flex flex-col gap-5 border-b border-[#252B33] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
              My Blogs
            </h2>

            <span className="rounded-full border border-[#FF6B00]/25 bg-[#FF6B00]/10 px-3 py-1 text-xs font-semibold text-[#FF8C42]">
              {blogs?.length ?? 0} Articles
            </span>
          </div>

          <p className="mt-2 text-sm leading-6 text-[#858585]">
            Manage your published articles and keep your stories updated.
          </p>
        </div>

        {sortedBlogs.length !== 0 && (
          <button
            type="button"
            onClick={() => navigate("/user/blogs/add")}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF8126] hover:shadow-lg hover:shadow-[#FF6B00]/20 active:scale-[0.98]"
          >
            <FaPlusCircle className="text-base" />
            Add Blog
          </button>
        )}
      </div>

      {/* Blog List */}
      <div className="relative flex flex-col gap-4">
        {sortedBlogs?.length > 0 ? (
          sortedBlogs.map((blog) => (
            <Link
              key={blog?._id}
              to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
              onClick={() => setActiveMenu(null)}
              className="group block min-w-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              <article className="relative overflow-visible rounded-2xl border border-[#252B33] bg-[#0D1219] transition-all duration-300 hover:border-[#FF6B00]/40 hover:bg-[#10161E]">
                <div className="flex min-w-0 flex-col sm:flex-row">
                  {/* Blog Image */}
                  <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-t-2xl sm:h-auto sm:min-h-[190px] sm:w-48 sm:rounded-l-2xl sm:rounded-tr-none md:w-56">
                    <img
                      src={blog?.img}
                      alt={blog?.title || "Blog cover"}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#0D1219]/40" />
                  </div>

                  {/* Blog Content */}
                  <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-xs text-[#858585]">
                        <FaRegCalendarAlt className="text-[#FF8C42]" />

                        {blog?.createdAt
                          ? new Date(blog.createdAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )
                          : "Date unavailable"}
                      </span>

                      {/* Three Dot Menu */}
                      <div className="relative shrink-0">
                        <button
                          type="button"
                          aria-label={`Options for ${blog?.title}`}
                          aria-expanded={activeMenu === blog?._id}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();

                            setActiveMenu((current) =>
                              current === blog?._id ? null : blog?._id,
                            );
                          }}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-transparent text-[#858585] transition-all hover:border-[#FF6B00]/30 hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                        >
                          <FiMoreHorizontal className="text-xl" />
                        </button>

                        {/* Dropdown */}
                        {activeMenu === blog?._id && (
                          <div
                            className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-xl border border-[#303030] bg-[#10151C] p-1.5 shadow-2xl shadow-black/50"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                navigate(`/user/blogs/edit/${blog?._id}`);
                                setActiveMenu(null);
                              }}
                              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#B3B3B3] transition-colors hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                            >
                              <FaRegEdit className="text-base" />
                              Edit Blog
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                navigate(
                                  blog?.slug ? `/blogs/${blog.slug}` : "/blogs",
                                );
                                setActiveMenu(null);
                              }}
                              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#B3B3B3] transition-colors hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                            >
                              <FaRegEye className="text-base" />
                              View Blog
                            </button>

                            <button
                              type="button"
                              onClick={(e) => handleCopyLink(e, blog)}
                              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#B3B3B3] transition-colors hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                            >
                              <FaRegCopy className="text-base" />
                              Copy Link
                            </button>

                            <div className="my-1 border-t border-[#252B33]" />

                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleDeleteBlogByUser(blog?._id);
                                setActiveMenu(null);
                              }}
                              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10"
                            >
                              <FaRegTrashAlt className="text-base" />
                              Delete Blog
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="mt-3 line-clamp-2 text-base font-bold leading-6 text-[#F5F5F5] transition-colors group-hover:text-[#FF8C42] sm:text-lg">
                      {blog?.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#858585]">
                      {blog?.content}
                    </p>

                    {/* Bottom Details */}
                    <div className="mt-auto flex items-center gap-5 border-t border-[#252B33] pt-4 mt-4">
                      <span
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#858585]"
                        title="Views"
                      >
                        <FaRegEye className="text-[#FF8C42]" />
                        {formatCount(blog?.viewsCount) ?? 0}
                        <span>Views</span>
                      </span>

                      <button
                        type="button"
                        title="Share"
                        onClick={(e) => handleShare(e, blog)}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#303030] text-[#B3B3B3] transition-all hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                      >
                        <FaShareNodes className="text-base" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 rounded-b-2xl bg-[#FF6B00] transition-all duration-300 group-hover:w-full" />
              </article>
            </Link>
          ))
        ) : (
          /* Empty State */
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#303030] bg-gradient-to-br from-[#10151C] via-[#0D1117] to-[#090C10] px-5 py-10 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF6B00]/25 bg-[#FF6B00]/10 shadow-[0_0_35px_rgba(255,107,0,0.08)]">
              <FaRegEdit className="text-3xl text-[#FF8C42]" />
            </div>

            <h3 className="text-xl font-bold tracking-tight text-[#F5F5F5]">
              Your Story Starts Here
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#858585]">
              You haven't published any blogs yet. Share your ideas, express
              your thoughts, and let the world discover your perspective.
            </p>

            <Link
              to="/user/blogs/add"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF8126] hover:shadow-orange-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C42]"
            >
              <FiPlus className="text-lg" />
              Create Your First Blog
            </Link>

            <span className="mt-4 text-[10px] font-semibold tracking-[0.18em] text-[#555D68]">
              YOUR IDEAS DESERVE TO BE HEARD
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyBlogs;
