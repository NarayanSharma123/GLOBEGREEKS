import React, { useState, useEffect } from "react";
import api from "../../../utils/api";
import { FaEye, FaArrowRight, FaHeart, FaRegComment } from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import AdContainer from "../../Ads/AdContainer";
import { toast } from "react-toastify";
import BlogNotFound from "./BlogNotFound";

const AllBlogs = ({ blogs, category }) => {
  const [blogList, setBlogList] = useState([]);
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("jwt"));

  useEffect(() => {
    setBlogList(blogs);
  }, [blogs]);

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
    <div className="w-full bg-[#121212] text-[#F5F5F5]">
      {/* Section Heading */}
      <div className="mb-8 text-center">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
          Discover & Explore
        </p>

        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
          <span className="capitalize">{category}</span>
          <span className="ml-3 text-lg font-semibold text-[#858585] sm:text-xl">
            ({blogList?.length || 0})
          </span>
        </h1>

        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#FF6B00]" />
      </div>

      {/* Blog Cards */}
      {blogList?.length > 0 ? (
        <div className="mx-auto grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogList
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .map((blog, idx) => (
              <React.Fragment key={blog._id}>
                <Link to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}>
                  <article className="group relative flex min-w-0 h-full flex-col overflow-hidden rounded-xl border border-[#303030] bg-[#181818] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/50 hover:shadow-xl hover:shadow-black/30">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden bg-[#1E1E1E] sm:h-52">
                      <img
                        src={blog.img}
                        alt={blog.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Category */}
                      {blog.category && (
                        <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-md border border-white/10 bg-[#121212]/90 px-3 py-1.5 text-[11px] font-semibold capitalize text-[#FF8C42] backdrop-blur-sm">
                          {blog.category}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex flex-1 flex-col p-4 sm:p-5">
                      {/* Date */}
                      <p className="pointer-events-none text-xs text-[#858585]">
                        {new Date(blog.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>

                      {/* Title */}
                      <h2 className="pointer-events-none min-h-12 mt-2 break-words text-base font-bold leading-6 text-[#F5F5F5] transition-colors duration-300 group-hover:text-[#FF8C42] line-clamp-2">
                        {blog.title}
                      </h2>

                      {/* Description */}
                      <p
                        className="pointer-events-none mt-2 line-clamp-2 break-words text-xs leading-6 text-[#B3B3B3]"
                        dangerouslySetInnerHTML={{ __html: blog.content }}
                      />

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

                      {/* Social Stats */}
                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#303030] pt-3 text-xs text-[#858585]">
                        {/* Views */}
                        <span
                          className="pointer-events-none flex items-center gap-1.5"
                          title="Views"
                        >
                          <FaEye className="text-[#FF8C42]" />
                          <span>{formatCount(blog.viewsCount) ?? 0}</span>
                        </span>

                        {/* Like */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();

                            if (isLoggedIn) {
                              handleLike(e, blog._id);
                            } else {
                              navigate("/user/login");
                            }
                          }}
                          aria-label={`Like ${blog.title}`}
                          title="Like"
                          className="relative z-20 flex cursor-pointer items-center gap-1.5 rounded-md transition-colors hover:text-[#FF8C42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
                        >
                          <FaHeart
                            className={
                              blog.isLiked ? "text-[#FF8C42]" : "text-[#858585]"
                            }
                          />
                          <span>{formatCount(blog.likesCount) ?? 0}</span>
                        </button>

                        {/* Comments */}
                        {/* <span
                          className="pointer-events-none flex items-center gap-1.5"
                          title="Comments"
                        >
                          <FaRegComment className="text-[#FF8C42]" />
                          <span>{blog.commentsCount ?? 0}</span>
                        </span> */}

                        {/* Share */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleShare(e, blog);
                          }}
                          aria-label={`Share ${blog.title}`}
                          title="Share"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#303030] text-[#B3B3B3] transition hover:border-[#FF6B00] cursor-pointer hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                        >
                          <FaShareNodes className="text-[#FF8C42]" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Link>

                {/* Advertisement after every 12 blogs */}
                {(idx + 1) % 12 === 0 && (
                  <div className="col-span-full w-full">
                    <AdContainer />
                  </div>
                )}
              </React.Fragment>
            ))}
        </div>
      ) : (
        <BlogNotFound />
      )}
    </div>
  );
};

export default AllBlogs;
