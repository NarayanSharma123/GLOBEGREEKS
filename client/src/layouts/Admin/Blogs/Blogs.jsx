import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaEdit,
  FaEye,
  FaHeart,
  FaSearch,
  FaFilter,
  FaChevronDown,
} from "react-icons/fa";
import { MdDeleteForever, MdCategory } from "react-icons/md";
import api from "../../../utils/api";
import { toast } from "react-toastify";
import MainLoader from "../../../Pages/Loader/MainLoader";

const Blogs = () => {
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [sortOpen, setSortOpen] = useState(false);
  const [sortSelected, setSortSelected] = useState("all");
  const [searchResults, setSearchResults] = useState(null);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // Get blogs data
  useEffect(() => {
    GetBlogsData();
  }, []);

  const GetBlogsData = async () => {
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

  // Search  blogs
  useEffect(() => {
    if (!search.trim()) {
      setSearchResults(null);
      return;
    }

    const searchBlogsByAdmin = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/search?q=${encodeURIComponent(search)}`,
        );

        setSearchResults(res.data.blogs);
        console.log("Search result: ", res.data.blogs);
      } catch (error) {
        toast.error("Failed to load search data, refresh page and try again.");
        console.log(
          "Failed to load search data, refresh page and try again.",
          error,
        );
        setSearchResults([]);
      }
    };

    searchBlogsByAdmin();
  }, [search]);

  const deleteBlogsByAdmin = async (id) => {
    try {
      const confirmDeleteBlog = window.confirm(
        "Are you sure you want to delete this blog?",
      );
      if (!confirmDeleteBlog) return;

      await api.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/delete/${id}`,
      );

      setBlogs((prevBlog) => prevBlog.filter((blog) => blog._id !== id));
      setSearchResults((prev) =>
        prev === null ? null : prev.filter((blog) => blog._id !== id),
      );

      GetBlogsData();

      toast.success("Blog deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete the blog. Please try again.");
    }
  };

  // Sorting
  const handleSortingBlogs = () => {
    const blogsCopy = [...(searchResults ?? blogs)];

    if (sortSelected === "newest") {
      return blogsCopy.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );
    }

    if (sortSelected === "oldest") {
      return blogsCopy.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      );
    }

    if (sortSelected === "ascending") {
      return blogsCopy.sort((a, b) =>
        (a?.user?.fullname || a?.user?.username || "").localeCompare(
          b?.user?.fullname || b?.user?.username || "",
        ),
      );
    }

    if (sortSelected === "descending") {
      return blogsCopy.sort((a, b) =>
        (b?.user?.fullname || b?.user?.username || "").localeCompare(
          a?.user?.fullname || a?.user?.username || "",
        ),
      );
    }

    return blogsCopy;
  };

  if (loading) return <MainLoader />;

  return (
    <div className="w-full space-y-5">
      {/* Search & Filter */}
      <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-0">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777] text-sm" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blogs by title, author, category..."
            className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#101010] border border-[#303030] text-sm text-[#F5F5F5] placeholder:text-[#666666] outline-none focus:border-[#FF8C42] focus:ring-1 focus:ring-[#FF8C42]/20 transition-all duration-200"
          />
        </div>

        {/* Filter */}
        <button
          type="button"
          className="h-12 min-w-[150px] px-4 flex items-center justify-between gap-4 rounded-xl bg-[#101010] border border-[#303030] text-sm text-[#D0D0D0] hover:border-[#75401F] hover:bg-[#181818] transition-all duration-200 cursor-pointer"
          onClick={() => setSortOpen(!sortOpen)}
        >
          <span className="flex items-center gap-2">
            <FaFilter className="text-[#FF8C42]" />
            <span>
              {sortSelected === "all"
                ? "All Blogs"
                : sortSelected === "newest"
                  ? "Newest First"
                  : sortSelected === "oldest"
                    ? "Oldest First"
                    : sortSelected === "ascending"
                      ? "Name (A-Z)"
                      : sortSelected === "descending"
                        ? "Name (Z-A)"
                        : "Sort By"}
            </span>
          </span>

          <FaChevronDown className="text-xs text-[#777777]" />
        </button>

        {sortOpen && (
          <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-full overflow-hidden rounded-xl border border-[#353535] bg-[#181818] p-1.5 shadow-2xl shadow-black/50">
            {[
              { label: "All Blogs", value: "all" },
              { label: "Newest First", value: "newest" },
              { label: "Oldest First", value: "oldest" },
              { label: "Name (A-Z)", value: "ascending" },
              { label: "Name (Z-A)", value: "descending" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setSortSelected(option.value);
                  setSortOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  sortSelected === option.value
                    ? "bg-[#FF6B00]/10 text-[#FF8A35]"
                    : "text-[#B3B3B3] hover:bg-[#252525] hover:text-white"
                }`}
              >
                <span>{option.label}</span>

                {sortSelected === option.value && (
                  <svg
                    className="h-4 w-4 text-[#FF8A35]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m5 12 4 4L19 6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* BLOGS LIST */}
      {(searchResults ?? blogs).length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {[...handleSortingBlogs()]?.map((blog) => {
            let tagArray = [];

            if (Array.isArray(blog.tags)) {
              tagArray = blog.tags;
            } else if (typeof blog.tags === "string") {
              tagArray = blog.tags.split(",");
            }

            return (
              <div
                key={blog._id}
                className="group min-w-0 h-full flex flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#101010] hover:border-[#75401F] transition-all duration-300"
              >
                {/* Blog Image */}
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#181818]">
                  <img
                    src={blog.img}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Category */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121212]/90 backdrop-blur-sm border border-[#75401F] text-[#FFB477] text-xs font-medium">
                      <MdCategory className="text-[#FF8C42]" />
                      {blog.category}
                    </span>
                  </div>

                  {/* Stats */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-3 px-3 py-2 rounded-lg bg-[#121212]/90 backdrop-blur-sm border border-[#383838]">
                    <span className="flex items-center gap-1.5 text-xs text-[#E5E5E5]">
                      <FaEye className="text-[#FF8C42]" />
                      {blog.viewsCount}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-[#E5E5E5]">
                      <FaHeart className="text-[#FF6B6B]" />
                      {blog.likesCount}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col min-w-0">
                  {/* Title */}
                  <h3 className="text-base font-semibold text-[#F5F5F5] leading-snug break-words line-clamp-1">
                    {blog.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-xs text-[#999999] leading-relaxed break-words whitespace-normal [overflow-wrap:anywhere] line-clamp-2">
                    {blog.content}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-4 min-w-0">
                    <div className="w-9 h-9 shrink-0 rounded-full bg-[#2A1B13] border border-[#75401F] flex items-center justify-center">
                      <span className="text-[#FF8C42] text-sm font-semibold">
                        {(blog?.user?.fullname || blog?.user?.username || "G")
                          .charAt(0)
                          .toUpperCase()}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] text-[#777777] uppercase tracking-wider">
                        Written by
                      </p>

                      <p className="text-sm text-[#D0D0D0] font-medium break-words">
                        {blog?.user?.fullname ||
                          blog?.user?.username ||
                          "GlobeGreeks Author"}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#303030] my-4" />

                  {/* Tags */}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#777777] uppercase tracking-wider mb-2">
                      Blog Tags
                    </p>

                    <div className="max-h-28 overflow-y-auto overflow-x-hidden pr-2 custom-tags-scrollbar">
                      <div className="flex flex-wrap gap-2">
                        {tagArray.length > 0 ? (
                          tagArray.map((tag, i) => (
                            <span
                              key={i}
                              className="inline-block max-w-full px-2.5 py-1.5 rounded-md bg-[#1D1D1D] border border-[#383838] text-[#B3B3B3] text-xs leading-relaxed whitespace-normal [overflow-wrap:anywhere]"
                            >
                              #{tag.trim()}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-[#666666]">
                            No Tags
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between gap-3 mt-auto pt-5">
                    <span className="text-xs text-[#777777]">
                      Blog Management
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#24180F] border border-[#75401F] text-[#FF8C42] hover:bg-[#352114] transition-all duration-200 cursor-pointer text-sm font-medium"
                        onClick={() =>
                          navigate(`/admin/blogs/edit/${blog._id}`)
                        }
                      >
                        <FaEdit />
                        <span>Edit</span>
                      </button>

                      <button
                        className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#211616] border border-[#633333] text-[#FF6B6B] hover:bg-[#3A1D1D] transition-all duration-200 cursor-pointer text-lg"
                        onClick={() => deleteBlogsByAdmin(blog._id)}
                        title="Delete Blog"
                      >
                        <MdDeleteForever />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="w-full flex flex-col items-center justify-center py-16 px-4 rounded-2xl border border-[#303030] bg-[#101010] text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#24180F] border border-[#75401F] flex items-center justify-center mb-4">
            <MdCategory className="text-3xl text-[#FF8C42]" />
          </div>

          <h3 className="text-lg font-semibold text-[#F5F5F5]">
            No Blogs Found
          </h3>

          <p className="text-sm text-[#858585] mt-2 max-w-sm">
            There are no blogs available at the moment.
          </p>
        </div>
      )}
    </div>
  );
};

export default Blogs;
