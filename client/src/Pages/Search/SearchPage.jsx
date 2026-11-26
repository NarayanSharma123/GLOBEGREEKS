import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import api from "../../utils/api";
import { FaEye, FaArrowRight, FaHeart } from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";
import AdContainer from "../Ads/AdContainer";
import NotCatFound from "../Blogs/NotCatFound";
import { toast } from "react-toastify";
import MainLoader from "../Loader/MainLoader";

const SearchPage = () => {
  const location = useLocation();
  const [blogList, setBlogList] = useState([]);
  const [loading, setLoading] = useState(false);

  const query = new URLSearchParams(location.search).get("query");

  useEffect(() => {
    if (!query) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/blog/search?query=${encodeURIComponent(query)}`,
        );
        setBlogList(res.data);
      } catch (error) {
        toast.error("Failed to load search data, refresh page and try again.");
        setBlogList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query]);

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

  const handleLike = async (e, blogId) => {
    e.preventDefault();
    e.stopPropagation();

    const previousState = [...blogList];

    const updatedBlogs = blogList.map((blog) =>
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

    setBlogList(updatedBlogs);

    try {
      await api.post(`${import.meta.env.VITE_BACKEND_URL}/blog/${blogId}/like`);
    } catch (error) {
      toast.error("Something went wrong, try again later.");
      setBlogList(previousState);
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

  return (
    <div className="min-h-screen w-full bg-[#121212] px-4 py-8 text-[#F5F5F5] sm:px-6 sm:py-10">
      {/* Page Heading */}
      <div className="mx-auto mb-8 max-w-7xl">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
          Discover & Explore
        </p>

        <h1 className="break-words text-center text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
          Search Results
        </h1>

        <p className="mt-2 break-words text-center text-sm text-[#858585] sm:text-base">
          Results for{" "}
          <span className="font-semibold text-[#FF8C42]">"{query}"</span>
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex min-h-[220px] items-center justify-center">
          <MainLoader />
        </div>
      )}

      {/* Empty State */}
      {!loading && blogList.length === 0 && (
        <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
          <NotCatFound />

          <h2 className="mt-4 text-lg font-bold text-[#F5F5F5]">
            No blogs found
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-[#858585]">
            We couldn't find any blogs matching your search. Try different
            keywords to discover more stories.
          </p>

          <Link
            to="/blogs"
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#FF6B00] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#E85D04]"
          >
            Explore All Blogs
          </Link>
        </div>
      )}

      {/* Search Results */}
      {!loading && blogList.length > 0 && (
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm text-[#858585]">
            Found{" "}
            <span className="font-semibold text-[#F5F5F5]">
              {blogList.length}
            </span>{" "}
            {blogList.length === 1 ? "result" : "results"}
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {blogList.map((blog, idx) => (
              <React.Fragment key={blog._id}>
                <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#303030] bg-[#181818] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/50 hover:shadow-xl hover:shadow-black/20">
                  {/* Blog Image */}
                  <Link
                    to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
                    className="relative block h-44 overflow-hidden bg-[#1E1E1E] sm:h-48"
                  >
                    <img
                      src={blog.img}
                      alt={blog.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {blog.category && (
                      <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-md border border-white/10 bg-[#121212]/90 px-3 py-1.5 text-[11px] font-semibold capitalize text-[#FF8C42] backdrop-blur-sm">
                        {blog.category}
                      </span>
                    )}
                  </Link>

                  {/* Blog Content */}
                  <div className="flex flex-1 flex-col p-4">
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
                      className="mt-2"
                    >
                      <h2 className="break-words text-sm font-bold leading-6 text-[#F5F5F5] transition-colors group-hover:text-[#FF8C42] sm:text-lg line-clamp-2 min-h-12">
                        {blog.title}
                      </h2>
                    </Link>

                    {/* Description */}
                    <p className="mt-2 line-clamp-3 break-words text-xs leading-6 text-[#B3B3B3]">
                      {blog.content}
                    </p>

                    {/* Author */}
                    <div className="pointer-events-none mt-auto mb-3 flex min-w-0 items-center gap-3 border-t border-[#303030] pt-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#FF6B00]/30 bg-[#252525] text-sm font-bold text-[#FF8C42]">
                        {blog?.user?.fullname?.charAt(0).toUpperCase() ||
                          blog?.user?.username?.charAt(0).toUpperCase() ||
                          "G"}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#F5F5F5]">
                          {blog?.user?.fullname ||
                            blog?.user?.username ||
                            "GlobeGreeks Author"}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#858585]">
                          Author
                        </p>
                      </div>
                    </div>

                    {/* Engagement Counts */}
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#303030] pt-3 text-xs text-[#858585]">
                      {/* Views */}
                      <span className="flex min-w-0 items-center gap-1.5">
                        <FaEye className="shrink-0 text-[#FF8C42]" />
                        <span>{formatCount(blog.viewsCount) ?? 0}</span>
                      </span>

                      {/* Likes */}
                      <button
                        type="button"
                        onClick={(e) => handleLike(e, blog._id)}
                        aria-label={`Like ${blog.title}`}
                        className="flex min-w-0 items-center gap-1.5 transition-colors hover:text-[#FF8C42]"
                      >
                        <FaHeart
                          className={
                            blog.isLiked ? "text-[#FF8C42]" : "text-[#858585]"
                          }
                        />
                        <span>{formatCount(blog.likesCount) ?? 0}</span>
                      </button>

                      {/* Share */}
                      <button
                        type="button"
                        onClick={(e) => handleShare(e, blog)}
                        aria-label={`Share ${blog.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#303030] text-[#B3B3B3] transition hover:border-[#FF6B00] hover:bg-[#FF6B00]/10 hover:text-[#FF8C42] cursor-pointer"
                      >
                        <FaShareNodes className="text-[#FF8C42]" />
                      </button>
                    </div>
                  </div>
                </article>

                {/* Advertisement */}
                {(idx + 1) % 12 === 0 && (
                  <div className="col-span-full">
                    <AdContainer />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
