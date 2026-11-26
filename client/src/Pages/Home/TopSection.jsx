import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiBookOpen, FiSearch } from "react-icons/fi";
import AdContainer from "../Ads/AdContainer";

const TopSection = ({ scrollToLatest }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search?query=${search}`);
  };

  return (
    <section className="relative isolate flex min-h-[620px] w-full items-center overflow-hidden bg-[#121212] text-[#F5F5F5] sm:min-h-[660px]">
      {/* Subtle Orange Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#FF6B00]/[0.06] blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16 lg:px-12 lg:py-20">
        {/* Main Hero Content */}
        <div className="w-full max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[#FF6B00]" />
            <span className="text-sm font-semibold tracking-[0.16em] text-[#FF8C42]">
              YOUR SPACE TO EXPLORE
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-3xl text-left text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Where Technology
            <br />
            Meets <span className="text-[#FF6B00]">Real Learning.</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-left text-base leading-7 text-[#B3B3B3] sm:text-lg sm:leading-8">
            Stay updated with daily tech events, industry trends, and hands-on
            developer knowledge — all in one place.
          </p>

          {/* Search */}
          <form
            action="/blogs"
            method="GET"
            className="mt-8 flex w-full max-w-xl items-center rounded-xl border border-[#303030] bg-[#1A1A1A] p-1.5 transition-colors focus-within:border-[#FF6B00]/70"
            onSubmit={handleSearch}
          >
            <FiSearch className="ml-3 shrink-0 text-lg text-[#858585]" />

            <input
              type="search"
              name="search"
              aria-label="Search blogs"
              placeholder="Search article by topic, category tags..."
              className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-[#F5F5F5] outline-none placeholder:text-[#777777] sm:text-base"
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />

            <button
              type="submit"
              aria-label="Search"
              className="flex h-11 w-12 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00] text-[#121212] transition-colors hover:bg-[#E85D04]"
            >
              <FiArrowRight className="text-xl" />
            </button>
          </form>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/blogs"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-[#121212] transition-colors hover:bg-[#E85D04] sm:text-base"
            >
              Explore Blogs
              <FiArrowRight className="text-lg" />
            </Link>

            <Link
              to="/about"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#383838] bg-[#1E1E1E] px-6 py-3 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B00] hover:text-[#FF8C42] sm:text-base"
            >
              About GlobeGreeks
            </Link>
          </div>
        </div>

        {/* Right Side — Editorial Accent */}
        <aside className="hidden lg:block">
          <div className="border-l border-[#303030] py-3 pl-7">
            <FiBookOpen className="mb-5 text-3xl text-[#FF6B00]" />

            <p className="text-sm font-medium uppercase tracking-[0.15em] text-[#858585]">
              Read · Learn · Grow
            </p>

            <p className="mt-4 text-2xl font-semibold leading-relaxed text-[#F5F5F5]">
              Great ideas
              <br />
              start with
              <br />
              <span className="text-[#FF6B00]">one story.</span>
            </p>

            <div className="mt-6 h-1 w-12 rounded-full bg-[#FF6B00]" />
          </div>
        </aside>

        {/* Advertisement */}
        <div className="col-span-1 w-full max-w-3xl lg:col-span-2">
          <AdContainer />
        </div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-[#303030]" />
    </section>
  );
};

export default TopSection;
