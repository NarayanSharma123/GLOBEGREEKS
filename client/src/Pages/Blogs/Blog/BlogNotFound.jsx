import React from "react";
import { Link } from "react-router-dom";
import { FiAlertCircle, FiArrowLeft, FiHome, FiBookOpen } from "react-icons/fi";

const BlogNotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#121212] px-5 py-12">
      <div className="w-full max-w-xl text-center">
        {/* 404 Illustration */}
        <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center rounded-full border border-[#FF6B00]/20 bg-[#1E1E1E]">
          <div className="absolute inset-3 rounded-full border border-dashed border-[#FF6B00]/30" />

          <FiAlertCircle className="text-7xl text-[#FF6B00]" />

          <span className="absolute -right-1 top-4 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold text-[#121212]">
            ERROR
          </span>
        </div>

        {/* Error Code */}
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#FF8C42]">
          Page not found
        </p>

        <h1 className="mb-2 text-7xl font-black tracking-tight text-[#F5F5F5] sm:text-8xl">
          404
        </h1>

        {/* Heading */}
        <h2 className="mb-4 text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
          Blog Not Found
        </h2>

        {/* Description */}
        <p className="mx-auto mb-9 max-w-md text-sm leading-7 text-[#B3B3B3] sm:text-base">
          Looks like this story has gone off the map. The blog you're looking
          for may have been removed or the link might be incorrect.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/blogs"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3.5 text-sm font-bold text-[#121212] transition duration-300 hover:bg-[#FF8C42] active:scale-95"
          >
            <FiBookOpen size={18} />
            Explore Blogs
          </Link>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#303030] bg-[#1E1E1E] px-6 py-3.5 text-sm font-semibold text-[#F5F5F5] transition duration-300 hover:border-[#FF6B00]/50 hover:bg-[#252525] hover:text-[#FF8C42]"
          >
            <FiHome size={18} />
            Go Home
          </Link>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-[#858585]">
          <span className="h-px w-8 bg-[#303030]" />
          <span>Keep exploring with GLOBEGREEKS</span>
          <span className="h-px w-8 bg-[#303030]" />
        </div>
      </div>
    </div>
  );
};

export default BlogNotFound;
