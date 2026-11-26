import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  FaEye,
  FaArrowRight,
  FaHeart,
  FaRegComment,
  FaLock,
} from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";

import AdContainer from "../../Ads/AdContainer";
import BlogNotFound from "./BlogNotFound";
import { toast } from "react-toastify";
import MainLoader from "../../Loader/MainLoader";
import NotFound from "../../NotFound";

const DetailedBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [viewAdded, setViewAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  const isLoggedIn = Boolean(localStorage.getItem("jwt"));

  const navigate = useNavigate();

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
        if (
          error?.response?.data?.message ===
          "Oops! We couldn't find the blog you're looking for. It may have been removed or the link might be incorrect."
        ) {
          navigate("/not-found");
          return;
        }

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
      <div className="flex flex-1 w-full h-screen justify-center items-center">
        <MainLoader />
      </div>
    );

  const paragraphs = blogs.content
    ?.split("\r\n\r\n")
    .map((para) => para.trim());

  const totalparagraph = paragraphs?.length || 0;
  const limit = isLoggedIn ? totalparagraph : Math.ceil(totalparagraph * 0.55);
  const limitParas = paragraphs?.slice(0, limit);

  return (
    <div className="min-h-screen bg-[#121212] pb-10 pt-8 text-[#F5F5F5] sm:pt-10">
      {/* Blog Header */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Featured Image */}
        <div className="overflow-hidden rounded-xl border border-[#303030] bg-[#181818]">
          <img
            src={blogs.img}
            alt={blogs.title}
            className="max-h-[560px] w-full object-cover"
          />
        </div>

        {/* Category & Stats */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex rounded-md border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-3 py-1.5 text-xs font-semibold capitalize text-[#FF8C42]">
            {blogs.category}
          </span>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#858585] sm:gap-5">
            {/* Views */}
            <span className="flex items-center gap-1.5" title="Views">
              <FaEye className="text-[#FF8C42]" />
              {formatCount(blogs.viewsCount) ?? 0}
            </span>

            {/* Likes */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                if (isLoggedIn) {
                  handleLike(e, blogs._id);
                } else {
                  navigate("/user/login");
                }
              }}
              className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#FF8C42]"
              aria-label="Like article"
            >
              <FaHeart
                className={blogs.isLiked ? "text-[#FF8C42]" : "text-[#858585]"}
              />
              {formatCount(blogs.likesCount) ?? 0}
            </button>

            {/* Share */}
            <button
              type="button"
              onClick={(e) => handleShare(e, blogs)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#303030] text-[#B3B3B3] transition hover:border-[#FF6B00] hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
              aria-label="Share article"
            >
              <FaShareNodes className="text-[#FF8C42]" />
            </button>
          </div>
        </div>

        {/* Blog Title */}
        <h1 className="mt-5 break-words text-2xl font-extrabold leading-tight tracking-tight text-[#F5F5F5] sm:text-3xl lg:text-4xl">
          {blogs.title}
        </h1>

        {/* Author Information */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#303030] pb-6">
          <div className="flex min-w-0 items-center gap-3">
            {/* Author Avatar */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#FF6B00]/30 bg-[#252525] text-base font-bold text-[#FF8C42]">
              {blogs?.user?.fullname?.charAt(0).toUpperCase() ||
                blogs?.user?.username?.charAt(0).toUpperCase() ||
                "G"}
            </div>

            {/* By Author Name */}
            <div className="min-w-0">
              <p className="text-xs text-[#858585]">Written by</p>

              <p className="mt-0.5 truncate text-sm font-semibold text-[#FF8C42]">
                {blogs?.user?.fullname ||
                  blogs?.user?.username ||
                  "GlobeGreeks Author"}
              </p>

              <p className="mt-1 text-xs text-[#858585]">
                {new Date(blogs.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          {blogs.updatedAt &&
            blogs.createdAt &&
            new Date(blogs.updatedAt).getTime() >
              new Date(blogs.createdAt).getTime() && (
              <p className="text-xs text-[#858585]">
                Updated on{" "}
                {new Date(blogs.updatedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            )}
        </div>
      </div>

      {/* Article Content */}
      <div className="relative mx-auto mt-8 max-w-3xl px-4 sm:mt-10 sm:px-6">
        {limitParas?.map((para, index) => {
          const isLast = index === limitParas.length - 1;

          return (
            <React.Fragment key={index}>
              <p
                className={`mb-6 whitespace-pre-line break-words text-base leading-8 text-[#B3B3B3] sm:text-lg sm:leading-9 ${
                  !isLoggedIn && isLast ? "select-none blur-sm" : ""
                }`}
              >
                {para}
              </p>

              {(index + 1) % 10 === 0 && (
                <div className="my-10">
                  <AdContainer />
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Guest Login Overlay */}
        {!isLoggedIn && (
          <div className="absolute bottom-0 left-0 z-10 flex min-h-56 w-full flex-col items-center justify-end rounded-xl border-t border-[#FF6B00]/20 bg-gradient-to-t from-[#121212] via-[#121212]/95 to-[#121212]/70 px-5 pb-6 pt-12 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 text-xl text-[#FF8C42]">
              <FaLock />
            </div>

            <h2 className="text-xl font-bold text-[#F5F5F5]">
              Unlock the Full Article
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#B3B3B3]">
              You're viewing a preview. Log in to continue reading the complete
              article.
            </p>

            <Link to={"/user/login"}>
              {" "}
              <button
                type="button"
                className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E85D04]"
              >
                Continue Reading
                <FaArrowRight />
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* Tags */}
      {blogs.tags?.length > 0 && (
        <div
          className={`mx-auto max-w-3xl px-4 sm:px-6 ${
            !isLoggedIn ? "mt-64" : "mt-10"
          }`}
        >
          <div className="border-t border-[#303030] pt-6">
            <h3 className="mb-4 text-lg font-bold text-[#F5F5F5]">Tags</h3>

            <div className="flex flex-wrap gap-2.5">
              {blogs?.tags.map((tag, index) => (
                <span
                  key={`${tag}-${index}`}
                  className="inline-flex max-w-full items-center rounded-lg border border-[#303030] bg-[#181818] px-3 py-2 text-sm text-[#B3B3B3] transition-colors hover:border-[#FF6B00]/40 hover:text-[#FF8C42]"
                >
                  <span className="mr-1 text-[#FF6B00]">#</span>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Advertisement */}
      <div className="mx-auto mt-12 max-w-4xl px-4 sm:px-6">
        <AdContainer />
      </div>
    </div>
  );
};

export default DetailedBlog;
