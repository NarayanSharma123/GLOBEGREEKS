import React from "react";
import { FiTag, FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const PopularTags = ({ tags = [] }) => {
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <section className="overflow-hidden rounded-xl border border-[#303030] bg-[#181818] p-5">
      {/* Heading */}
      <div className="mb-5 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-base font-bold text-[#F5F5F5]">
          <FiTag className="text-lg text-[#FF6B00]" />
          Popular Tags
        </h3>

        <span className="rounded-md border border-[#303030] bg-[#1E1E1E] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#858585]">
          {tags.length} Topics
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link
            key={tag.name}
            to={`/search?query=${encodeURIComponent(tag.name)}`}
            className="group inline-flex max-w-full items-center gap-2 rounded-lg border border-[#303030] bg-[#1E1E1E] px-3 py-2.5 transition-all duration-200 hover:border-[#FF6B00]/60 hover:bg-[#FF6B00]/[0.07]"
          >
            <span className="truncate text-xs font-medium capitalize text-[#B3B3B3] transition-colors group-hover:text-[#FF8C42]">
              {tag.name}
            </span>

            <span className="shrink-0 rounded-md bg-[#252525] px-1.5 py-0.5 text-[10px] font-semibold text-[#858585] transition-colors group-hover:bg-[#FF6B00]/15 group-hover:text-[#FF8C42]">
              {tag.count}
            </span>

            <FiArrowUpRight className="shrink-0 text-xs text-[#555555] transition-colors group-hover:text-[#FF6B00]" />
          </Link>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-5 border-t border-[#303030] pt-4">
        <p className="text-xs leading-5 text-[#858585]">
          Explore topics and discover stories that interest you.
        </p>
      </div>
    </section>
  );
};

export default PopularTags;
