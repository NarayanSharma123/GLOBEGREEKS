import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FaRegComment,
  FaRegEye,
  FaRegCalendarAlt,
  FaRegEdit,
  FaRegTrashAlt,
  FaRegCopy,
  FaRegPlusSquare,
  FaPlusCircle,
} from "react-icons/fa";
import { FiMoreHorizontal, FiPlus } from "react-icons/fi";
import { useEffect } from "react";
import api from "../../../utils/api";
import { FaShareNodes } from "react-icons/fa6";
import { toast } from "react-toastify";
import { MdEdit } from "react-icons/md";

const RecentBlogs = ({ blogs, deleteBlogByUser }) => {
  const [activeMenu, setActiveMenu] = useState(null);

  const navigate = useNavigate();

  const sortedBlogs = [...blogs].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  const recentBlogs = sortedBlogs.slice(0, 5);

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
      const url = `${window.location.origin}/blogs/${blog.slug}`;
      await navigator.clipboard.writeText(url);
    } catch (error) {
      console.error("Unable to copy blog link:", error);
    }
  };

  const handleShare = async (e, blog) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      // copy link
      const url = `${window.location.origin}/blogs/${blog.slug}`;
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
    <section className="relative w-full overflow-hidden rounded-2xl border border-[#202833] bg-[#070B10] p-4 pb-19 sm:p-6 lg:p-7 lg:pb-20">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FF6B00]/5 blur-[100px]" />

      {/* Header */}
      <div className="relative mb-5 flex items-center justify-between gap-4 border-b border-[#252B33] pb-4">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="h-5 w-1 rounded-full bg-[#FF6B00]" />

            <h2 className="text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
              Recent Blogs
            </h2>
          </div>

          <p className="text-sm text-[#858585]">
            Explore the latest articles and insights.
          </p>
        </div>

        {recentBlogs.length !== 0 && (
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

      {/* Recent blog list */}
      <div className="relative flex flex-col gap-3">
        {recentBlogs?.length !== 0 ? (
          recentBlogs?.map((blog) => (
            <Link
              key={blog?._id}
              to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
              onClick={() => setActiveMenu(null)}
              className="group block min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
            >
              <article className="relative overflow-visible rounded-xl border border-[#202833] bg-gradient-to-r from-[#10151C] to-[#0B0F14] transition-colors duration-200 group-hover:border-[#FF6B00]/40">
                <div className="flex min-w-0">
                  {/* Blog image */}
                  <div className="relative min-h-[130px] w-24 shrink-0 overflow-hidden sm:w-36 md:w-44">
                    <img
                      src={blog?.img}
                      alt={blog?.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-[#10151C]/40" />
                  </div>

                  {/* Blog content */}
                  <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
                    {/* Date and menu */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex min-w-0 items-center gap-1.5 text-[10px] text-[#858585] sm:text-xs">
                        <FaRegCalendarAlt className="shrink-0 text-[#FF8C42]" />
                        <span className="truncate">
                          {blog?.createdAt
                            ? (() => {
                                const dateObj = new Date(blog?.createdAt);
                                const day = dateObj.getDate();
                                const month = dateObj?.toLocaleDateString(
                                  "en-US",
                                  {
                                    month: "short",
                                  },
                                );
                                const year = dateObj.getFullYear();

                                return `${day}-${month}-${year}`;
                              })()
                            : ""}
                        </span>
                      </span>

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
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#858585] transition-colors hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                        >
                          <FiMoreHorizontal className="text-xl" />
                        </button>

                        {/* Dropdown */}
                        {activeMenu === blog?._id && (
                          <div
                            className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-[#303030] bg-[#10151C] p-1.5 shadow-xl sm:w-48"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                          >
                            <button
                              onClick={() => {
                                navigate(`/user/blogs/edit/${blog?._id}`);
                                setActiveMenu(null);
                              }}
                              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#B3B3B3] cursor-pointer transition-colors hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                            >
                              <FaRegEdit className="text-base" />
                              Edit Blog
                            </button>

                            <button
                              onClick={() => {
                                navigate(
                                  blog?.slug ? `/blogs/${blog.slug}` : "/blogs",
                                );
                                setActiveMenu(null);
                              }}
                              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#B3B3B3] cursor-pointer transition-colors hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                            >
                              <FaRegEye className="text-base" />
                              View Blog
                            </button>

                            <button
                              type="button"
                              onClick={(e) => handleCopyLink(e, blog)}
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#B3B3B3] transition-colors hover:bg-[#FF6B00]/10 hover:text-[#FF8C42] cursor-pointer"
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
                                deleteBlogByUser(blog?._id);
                                setActiveMenu(null);
                              }}
                              className="flex w-full items-center cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-400 transition-colors hover:bg-red-500/10"
                            >
                              <FaRegTrashAlt className="text-base" />
                              Delete Blog
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="mt-1.5 line-clamp-1 text-sm font-semibold leading-5 text-[#F5F5F5] transition-colors group-hover:text-[#FF8C42] sm:text-base">
                      {blog?.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#B3B3B3] sm:text-sm">
                      {blog?.content}
                    </p>

                    {/* Views and comments */}
                    <div className="mt-auto flex items-center gap-4 border-t border-[#252B33] pt-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 text-xs text-[#858585]"
                        title="Views"
                      >
                        <FaRegEye className="text-[#FF8C42]" />
                        {formatCount(blog?.viewsCount ?? 0)}
                      </span>

                      {/* <span
                      className="inline-flex items-center gap-1.5 text-xs text-[#858585]"
                      title="Comments"
                    >
                      <FaRegComment className="text-[#FF8C42]" />
                      {formatCount(blog?.comments)}
                    </span> */}

                      <button
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#303030] text-[#B3B3B3] transition hover:border-[#FF6B00] hover:bg-[#FF6B00]/10 hover:text-[#FF8C42] cursor-pointer"
                        title="Share"
                        onClick={(e) => handleShare(e, blog)}
                      >
                        <FaShareNodes className="text-[#FF8C42]" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hover accent */}
                <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 rounded-b-xl bg-[#FF6B00] transition-all duration-300 group-hover:w-full" />
              </article>
            </Link>
          ))
        ) : (
          <div className="flex min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#303030] bg-gradient-to-br from-[#10151C] via-[#0D1117] to-[#090C10] px-5 py-10 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF6B00]/25 bg-[#FF6B00]/10 shadow-[0_0_35px_rgba(255,107,0,0.08)]">
              <FaRegEdit className="text-3xl text-[#FF8C42]" />
            </div>

            <h3 className="text-lg font-bold tracking-tight text-[#F5F5F5] sm:text-xl">
              Your Story Starts Here
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#858585]">
              You haven't published any blogs yet. Share your ideas, express
              your thoughts, and let the world discover your perspective.
            </p>

            <Link
              to="/user/blogs/add"
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF8126] hover:shadow-orange-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C42] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
            >
              <FiPlus className="text-lg" />
              Create Your First Blog
            </Link>

            <span className="mt-4 text-[11px] tracking-wide text-[#555D68]">
              YOUR IDEAS DESERVE TO BE HEARD
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

export default RecentBlogs;
