import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import api from "../../utils/api";
import { toast } from "react-toastify";

const ExploreCategories = () => {
  const [category, setCategory] = useState([]);

  // Fetch all categories
  useEffect(() => {
    const GetAllCategory = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/categories/all`,
        );

        setCategory(res.data.categories);
        toast.success("Sucessfully fetched category");
      } catch (error) {
        console.log("Category fetching error: ", error);
      }
    };

    GetAllCategory();
  }, []);

  return (
    <section className="rounded-xl border border-[#303030] bg-[#181818] p-5">
      {/* Heading */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
            Discover
          </p>

          <h3 className="text-base font-bold text-[#F5F5F5]">
            Explore Categories
          </h3>
        </div>

        <Link
          to="/categories"
          aria-label="View all categories"
          className="rounded-lg border border-[#303030] p-2 text-[#FF8C42] transition hover:border-[#FF6B00] hover:bg-[#FF6B00]/10"
        >
          <FiArrowUpRight className="text-lg" />
        </Link>
      </div>

      {/* Dynamic Categories */}
      {category?.length > 0 ? (
        <div className="space-y-1">
          {category
            ?.filter((cat) => cat?.isActive === true)
            ?.map((cat, index) => {
              const name = cat.name?.trim();

              if (!name) return null;

              return (
                <Link
                  key={`${name}-${index}`}
                  to={`/search?query=${encodeURIComponent(cat.name)}`}
                  className="group flex items-center justify-between gap-3 rounded-lg border border-transparent px-3 py-3 transition hover:border-[#303030] hover:bg-[#1E1E1E]"
                >
                  <span className="min-w-0 truncate text-sm font-medium capitalize text-[#B3B3B3] transition group-hover:text-[#F5F5F5]">
                    {name}
                  </span>

                  <span className="shrink-0 rounded-md bg-[#252525] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#FF8C42] transition group-hover:bg-[#FF6B00]/10">
                    {cat.postCount ?? 0}
                  </span>
                </Link>
              );
            })}
        </div>
      ) : (
        <p className="py-5 text-center text-sm text-[#858585]">
          No categories available.
        </p>
      )}

      {/* Footer */}
      <Link
        to="/blogs"
        className="mt-4 flex items-center justify-center gap-2 border-t border-[#303030] pt-4 text-xs font-semibold text-[#FF8C42] transition hover:text-[#FF6B00]"
      >
        Explore All Topics
        <FiArrowUpRight />
      </Link>
    </section>
  );
};

export default ExploreCategories;
