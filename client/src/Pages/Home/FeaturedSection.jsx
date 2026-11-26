import React from "react";
import { FaUser, FaFolderOpen, FaArrowRight, FaBookmark } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const FeaturedSection = ({ featuredBlogs }) => {
  const navigate = useNavigate();

  const sortedFeaturedBlogs = [...(featuredBlogs || [])].sort((a, b) => {
    const viewsDifference = (b.viewsCount || 0) - (a.viewsCount || 0);

    if (viewsDifference !== 0) return viewsDifference;

    return (b.likesCount || 0) - (a.likesCount || 0);
  });

  return (
    <section className="w-full bg-[#121212] py-12 text-[#F5F5F5]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF8C42]">
              <FaBookmark />
              Editor's Pick
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Featured <span className="text-[#FF6B00]">Stories</span>
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#B3B3B3] sm:text-base">
              Handpicked stories worth your time, curated for curious minds.
            </p>
          </div>

          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 rounded-lg border border-[#303030] px-4 py-2.5 text-sm font-semibold text-[#F5F5F5] transition hover:border-[#FF6B00] hover:text-[#FF8C42]"
          >
            Explore all
            <FaArrowRight className="text-xs" />
          </Link>
        </div>

        {/* Featured Layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]">
          {/* Main Featured Blog */}
          {sortedFeaturedBlogs?.slice(0, 1)?.map((blog) => (
            <Link
              to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
              className="group relative min-h-[440px] overflow-hidden rounded-2xl border border-[#303030] bg-[#1E1E1E] sm:min-h-[520px]"
            >
              <img
                src={blog.img}
                alt={blog.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/5" />

              {/* Featured Badge */}
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-md bg-[#FF6B00] px-3 py-1.5 text-xs font-bold text-[#121212]">
                <FaBookmark />
                FEATURED
              </div>

              {/* Article Content */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium text-gray-300">
                  <span className="rounded-md border border-[#FF6B00]/50 bg-[#FF6B00]/15 px-3 py-1.5 text-[#FF8C42]">
                    {blog.category}
                  </span>

                  <span>
                    {new Date(blog.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <h3 className="max-w-2xl text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                  {blog?.title}
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-6 line-clamp-3 text-gray-300 sm:text-base">
                  {blog?.content}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF6B00]/40 bg-[#FF6B00]/15 text-[#FF8C42]">
                      <FaUser />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Written by</p>
                      <p className="text-sm font-semibold">
                        {blog?.user?.fullname ||
                          blog?.user?.username ||
                          "GlobeGreeks Author"}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      navigate(blog?.slug ? `/blogs/${blog.slug}` : "/blogs")
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FF6B00] px-4 py-3 text-sm font-bold cursor-pointer text-[#121212] transition hover:bg-[#E85D04]"
                  >
                    Read article
                    <FiArrowUpRight className="text-lg" />
                  </button>
                </div>
              </div>
            </Link>
          ))}

          {/* Other Featured Articles */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold sm:text-xl">
                More to <span className="text-[#FF8C42]">Explore</span>
              </h3>

              <span className="text-xs text-[#858585]">Editor's list</span>
            </div>

            {sortedFeaturedBlogs?.slice(1, 5)?.map((blog) => (
              <Link
                key={blog._id}
                to={blog?.slug ? `/blogs/${blog.slug}` : "/blogs"}
                className="group flex min-h-[130px] flex-1 gap-4 overflow-hidden rounded-xl border border-[#303030] bg-[#1E1E1E] p-3 transition duration-300 hover:border-[#FF6B00]/60 hover:bg-[#181818] sm:p-4"
              >
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-lg sm:h-32 sm:w-36">
                  <img
                    src={blog?.img}
                    alt={blog?.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-xs font-semibold text-[#FF8C42]">
                      {blog?.category}
                    </span>
                  </div>

                  <h4 className="line-clamp-2 text-sm font-bold leading-5 transition group-hover:text-[#FF8C42] sm:text-base sm:leading-6 break-all">
                    {blog?.title}
                  </h4>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-xs text-[#858585]">
                      {new Date(blog.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>

                    <button
                      onClick={() =>
                        navigate(blog?.slug ? `/blogs/${blog.slug}` : "/blogs")
                      }
                      aria-label={`Read ${blog.title}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#303030] text-[#FF8C42] transition hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-[#121212] cursor-pointer"
                    >
                      <FiArrowUpRight />
                    </button>
                  </div>
                </div>
              </Link>
            ))}

            {/* View More */}
            <Link
              to="/blogs"
              className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#454545] px-4 py-4 text-sm font-semibold text-[#B3B3B3] transition hover:border-[#FF6B00] hover:text-[#FF8C42]"
            >
              <FaFolderOpen />
              Discover more stories
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
