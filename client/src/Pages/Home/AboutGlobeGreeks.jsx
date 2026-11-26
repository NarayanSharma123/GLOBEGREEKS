import React from "react";
import { FiGlobe, FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import AdContainer from "../Ads/AdContainer";

const AboutGlobeGreeks = () => {
  return (
    <>
      <section className="relative overflow-hidden rounded-xl border border-[#303030] bg-[#181818] p-5">
        {/* Subtle background accent */}
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#FF6B00]/[0.07] blur-2xl" />

        {/* Heading */}
        <div className="relative mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FF6B00]/20 bg-[#FF6B00]/10">
            <FiGlobe className="text-xl text-[#FF6B00]" />
          </div>

          <div>
            <h3 className="text-base font-bold text-[#F5F5F5]">
              About GlobeGreeks
            </h3>
            <p className="mt-0.5 text-[11px] text-[#858585]">
              Stories without boundaries
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="relative text-sm leading-6 text-[#B3B3B3]">
          GlobeGreeks brings together ideas, knowledge, and perspectives through
          stories that inform, inspire, and spark curiosity.
        </p>

        {/* Divider */}
        <div className="my-4 h-px bg-[#303030]" />

        {/* Highlights */}
        <div className="mb-4 flex flex-wrap gap-2">
          {["Fresh Ideas", "Useful Insights", "New Perspectives"].map(
            (item) => (
              <span
                key={item}
                className="rounded-md border border-[#303030] bg-[#1E1E1E] px-2.5 py-1.5 text-[10px] font-medium text-[#B3B3B3]"
              >
                {item}
              </span>
            ),
          )}
        </div>

        {/* CTA */}
        <Link
          to="/about"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF8C42] transition-colors hover:text-[#FF6B00]"
        >
          Discover Our Story
          <FiArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </section>

      {/* Advertisement */}
      <div>
        <AdContainer />
      </div>
    </>
  );
};

export default AboutGlobeGreeks;
